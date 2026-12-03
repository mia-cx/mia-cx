---
tags:
  - post
description: "A private GitHub repo with one file that builds Aseprite for Windows, macOS and Linux, no Steam needed."
created_at: "2026-12-03T00:00"
---

I bought Aseprite on Steam ages ago, and that's fine on my own machines, but I also needed it on a couple of computers where I can't install Steam. Aseprite's source is public though, and the license actually lets you build it yourself for personal use, so I set up a tiny private GitHub repo that does the whole build for me (Windows, macOS & Linux) and spits out a zip for each.

A few friends wanted the same thing, so I figured I'd write it down. All you need is a free GitHub account and about five minutes. The builds run on GitHub's servers, so nothing gets installed on your own computer, and all three platforms build at the same time: in my runs macOS took about 12 minutes, Linux 14 to 19, and Windows the longest at 36 to 38.

## Why it's not a fork

At first I was gonna make a private fork of Aseprite, but GitHub doesn't let you make a private fork of a public repo. Turns out you don't even need the source in your repo *at all*, the workflow just downloads it fresh from Aseprite's own repo every time it runs, builds it and throws it away again. So your repo is literally one file, and it never needs updating, cause every run grabs whatever version you ask for.

## 1. Make a private repo

1. Go to https://github.com/new.
2. Name it whatever you want (I went with `aseprite-build`).
3. Pick **Private**.
4. Click **Create repository**.

![[aseprite-01-new-repo.webp|GitHub's new repository form, named aseprite-demo, with visibility set to Private]]

## 2. Add the workflow

1. On your new repo's page, click **creating a new file**.

   ![[aseprite-02-create-file-link.webp|The empty repo's Quick setup box, with the creating a new file link ringed]]

2. Name it `.github/workflows/build.yml` (just type the slashes and GitHub makes the folders for you).
3. Paste in the workflow below.

   ![[aseprite-03-editor.webp|GitHub's file editor with the name .github/workflows/build.yml and the workflow pasted in]]

4. Click **Commit changes**, and then **Commit changes** again.

   ![[aseprite-04-commit-dialog.webp|The Commit changes dialog, with its Commit changes button ringed]]

```yaml
# Builds Aseprite from source for Windows, Linux and macOS.
# Run it from the Actions tab; each platform lands as an artifact.
# Keep this repo private: the Aseprite EULA allows personal builds, not redistribution.
name: build
on:
  workflow_dispatch:
    inputs:
      ref:
        description: Aseprite version (empty = latest release)
        required: false

jobs:
  build:
    name: ${{ matrix.name }}
    runs-on: ${{ matrix.os }}
    strategy:
      fail-fast: false
      matrix:
        include:
          - { name: windows-x64, os: windows-latest, arch: x64 }
          # Oldest available runner: older glibc runs on more distros.
          - { name: linux-x64, os: ubuntu-22.04, arch: x64 }
          - { name: macos-arm64, os: macos-latest, arch: arm64 }
    defaults:
      run:
        shell: bash
    steps:
      - name: Pick version
        env:
          GH_TOKEN: ${{ github.token }}
          REF: ${{ inputs.ref }}
        run: echo "ref=${REF:-$(gh release view -R aseprite/aseprite --json tagName -q .tagName)}" >> "$GITHUB_ENV"

      - uses: actions/checkout@v7
        with:
          repository: aseprite/aseprite
          ref: ${{ env.ref }}
          submodules: recursive

      - name: Install Linux dependencies
        if: runner.os == 'Linux'
        run: |
          sudo apt-get update -qq
          sudo apt-get install -y \
            libpixman-1-dev libfreetype6-dev libharfbuzz-dev zlib1g-dev \
            libx11-dev libxcursor-dev libxi-dev libxrandr-dev libgl1-mesa-dev \
            libfontconfig1-dev

      - name: Download Skia
        run: |
          skia_url=$(bash laf/misc/skia-url.sh release ${{ matrix.arch }} | xargs)
          curl --ssl-revoke-best-effort -fL -o skia.zip "$skia_url"
          unzip -q skia.zip -d skia

      - uses: aseprite/get-ninja@main

      - uses: TheMrMilchmann/setup-msvc-dev@v4
        if: runner.os == 'Windows'
        with:
          arch: x64

      - name: Configure
        run: |
          cmake -S . -B build -G Ninja \
            -DCMAKE_BUILD_TYPE=Release \
            -DCMAKE_OSX_DEPLOYMENT_TARGET=11.0 \
            -DENABLE_CCACHE=OFF \
            -DLAF_BACKEND=skia \
            -DSKIA_DIR="$PWD/skia" \
            -DSKIA_LIBRARY_DIR="$PWD/skia/out/Release-${{ matrix.arch }}"

      - name: Build
        run: cmake --build build --target aseprite

      - name: Package
        run: |
          out="aseprite-$ref-${{ matrix.name }}"
          mkdir "$out"
          case "${{ runner.os }}" in
            Windows) cp build/bin/aseprite.exe "$out/" && cp -r build/bin/data "$out/" ;;
            Linux)   cp build/bin/aseprite "$out/" && cp -r build/bin/data "$out/" ;;
            macOS)   cp -R build/bin/Aseprite.app "$out/" \
                       && codesign --force --deep --sign - "$out/Aseprite.app" ;;
          esac
          echo "out=$out" >> "$GITHUB_ENV"

      - name: Smoke test
        run: |
          case "${{ runner.os }}" in
            Windows) "$out/aseprite.exe" --version ;;
            Linux)   "$out/aseprite" --version ;;
            macOS)   "$out/Aseprite.app/Contents/MacOS/aseprite" --version ;;
          esac

      # Zipped here (not by upload-artifact) so Unix permissions and the macOS bundle survive.
      - name: Archive
        run: |
          if [[ "${{ runner.os }}" == "Windows" ]]; then
            7z a "$out.zip" "$out" > /dev/null
          elif [[ "${{ runner.os }}" == "macOS" ]]; then
            ditto -c -k --keepParent "$out" "$out.zip"
          else
            tar -czf "$out.tar.gz" "$out"
          fi

      - uses: actions/upload-artifact@v7
        with:
          name: ${{ env.out }}
          path: ${{ env.out }}.*
          compression-level: 0
```

## 3. Run a build

1. Open your repo's **Actions** tab.
2. Click **build** in the list on the left.
3. Click **Run workflow**.

   ![[aseprite-05-actions.webp|The Actions tab with the build workflow selected and its Run workflow button ringed]]

4. Leave the version empty to get the latest release, or type a specific one from [Aseprite's releases](https://github.com/aseprite/aseprite/releases), like `v1.3.18.6`. Then hit the green **Run workflow** button.

   ![[aseprite-06-run-workflow.webp|The Run workflow menu with an empty Aseprite version box and the green Run workflow button ringed]]

Now you just wait, it all runs on GitHub's servers so you can close the tab and go do something else (and GitHub emails you if it fails).

## 4. Download it and run it

Open the run and scroll down to **Artifacts**. Each platform's build shows up there as soon as it's done, so you don't have to wait for Windows if you're on a Mac. Click the name of the one for your computer to download it:

![[aseprite-07-artifacts.webp|The run's Artifacts list with the linux-x64, macos-arm64 and windows-x64 downloads ringed]]

| Ends in | For |
| --- | --- |
| `windows-x64` | Windows PCs |
| `macos-arm64` | Macs with Apple Silicon (M1 or newer) |
| `linux-x64` | Linux PCs |

GitHub wraps every download in a zip (kinda annoying), so you unzip it and then unzip (or extract) the file inside. What you end up with is just a folder, and you can keep it anywhere, even on a USB stick.

- **Windows**: run `aseprite.exe`. If SmartScreen pops up, click **More info** and then **Run anyway**. Keep the `data` folder next to `aseprite.exe`.
- **macOS**: right-click `Aseprite.app`, pick **Open** and confirm. You only have to do that the first time, cause the app isn't signed by Apple. Move it to Applications if you like.
- **Linux**: run `./aseprite` from the folder, with the `data` folder next to it. Most desktop distros already have everything it needs, and if it won't start, install pixman, freetype, harfbuzz and fontconfig from your package manager.

GitHub deletes artifacts after 90 days, so hang on to your download.

## Updating

When a new version of Aseprite comes out, just do [step 3](#3-run-a-build) again and download the new build. Your settings and extensions carry over, cause Aseprite keeps those outside its own folder.

## Keep it private

[Aseprite's license](https://github.com/aseprite/aseprite/blob/main/EULA.txt) lets you build it for yourself, NOT share the builds, so keep the repo private and don't pass the zips around. If a friend wants it too, send them this post in stead of the zip. And if you end up using it a lot, please buy it on [aseprite.org](https://www.aseprite.org) or Steam, it's about $20 and the people who make it genuinely deserve it :)
