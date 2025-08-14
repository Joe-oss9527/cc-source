var fK0 = E((Xn5, v4B) => {
    var {
        spawnSync: Kj1
    } = W1("node:child_process"), {
        createHash: hO6
    } = W1("node:crypto"), S4B = PK0(), gO6 = c71(), uO6 = We(), O4B = Zj1(), {
        config: mO6,
        engines: T4B,
        optionalDependencies: dO6
    } = vK0(), cO6 = process.env.npm_package_config_libvips || mO6.libvips, j4B = S4B(cO6).version, lO6 = ["darwin-arm64", "darwin-x64", "linux-arm", "linux-arm64", "linux-s390x", "linux-x64", "linuxmusl-arm64", "linuxmusl-x64", "win32-ia32", "win32-x64"], Cj1 = {
        encoding: "utf8",
        shell: !0
    }, pO6 = (A) => {
        if (A instanceof Error) console.error(`sharp: Installation error: ${A.message}`);
        else console.log(`sharp: ${A}`)
    }, y4B = () => O4B.isNonGlibcLinuxSync() ? O4B.familySync() : "", iO6 = () => `${process.platform}${y4B()}-${process.arch}`, Je = () => {
        if (k4B()) return "wasm32";
        let {
            npm_config_arch: A,
            npm_config_platform: B,
            npm_config_libc: Q
        } = process.env, Z = typeof Q === "string" ? Q : y4B();
        return `${B||process.platform}${Z}-${A||process.arch}`
    }, nO6 = () => {
        try {
            return W1(`@img/sharp-libvips-dev-${Je()}/include`)
        } catch {
            try {
                return (() => {
                    throw new Error("Cannot require module " + "@img/sharp-libvips-dev/include");
                })()
            } catch {}
        }
        return ""
    }, aO6 = () => {
        try {
            return (() => {
                throw new Error("Cannot require module " + "@img/sharp-libvips-dev/cplusplus");
            })()
        } catch {}
        return ""
    }, sO6 = () => {
        try {
            return W1(`@img/sharp-libvips-dev-${Je()}/lib`)
        } catch {
            try {
                return W1(`@img/sharp-libvips-${Je()}/lib`)
            } catch {}
        }
        return ""
    }, rO6 = () => {
        if (process.release?.name === "node" && process.versions) {
            if (!uO6(process.versions.node, T4B.node)) return {
                found: process.versions.node,
                expected: T4B.node
            }
        }
    }, k4B = () => {
        let {
            CC: A
        } = process.env;
        return Boolean(A && A.endsWith("/emcc"))
    }, oO6 = () => {
        if (process.platform === "darwin" && process.arch === "x64") return (Kj1("sysctl sysctl.proc_translated", Cj1).stdout || "").trim() === "sysctl.proc_translated: 1";
        return !1
    }, P4B = (A) => hO6("sha512").update(A).digest("hex"), tO6 = () => {
        try {
            let A = P4B(`imgsharp-libvips-${Je()}`),
                B = S4B(dO6[`@img/sharp-libvips-${Je()}`]).version;
            return P4B(`${A}npm:${B}`).slice(0, 10)
        } catch {}
        return ""
    }, eO6 = () => Kj1(`node-gyp rebuild --directory=src ${k4B()?"--nodedir=emscripten":""}`, {
        ...Cj1,
        stdio: "inherit"
    }).status, _4B = () => {
        if (process.platform !== "win32") return (Kj1("pkg-config --modversion vips-cpp", {
            ...Cj1,
            env: {
                ...process.env,
                PKG_CONFIG_PATH: x4B()
            }
        }).stdout || "").trim();
        else return ""
    }, x4B = () => {
        if (process.platform !== "win32") return [(Kj1('which brew >/dev/null 2>&1 && brew environment --plain | grep PKG_CONFIG_LIBDIR | cut -d" " -f2', Cj1).stdout || "").trim(), process.env.PKG_CONFIG_PATH, "/usr/local/lib/pkgconfig", "/usr/lib/pkgconfig", "/usr/local/libdata/pkgconfig", "/usr/libdata/pkgconfig"].filter(Boolean).join(":");
        else return ""
    }, bK0 = (A, B, Q) => {
        if (Q) Q(`Detected ${B}, skipping search for globally-installed libvips`);
        return A
    }, AT6 = (A) => {
        if (Boolean(process.env.SHARP_IGNORE_GLOBAL_LIBVIPS) === !0) return bK0(!1, "SHARP_IGNORE_GLOBAL_LIBVIPS", A);
        if (Boolean(process.env.SHARP_FORCE_GLOBAL_LIBVIPS) === !0) return bK0(!0, "SHARP_FORCE_GLOBAL_LIBVIPS", A);
        if (oO6()) return bK0(!1, "Rosetta", A);
        let B = _4B();
        return !!B && gO6(B, j4B)
    };
    v4B.exports = {
        minimumLibvipsVersion: j4B,
        prebuiltPlatforms: lO6,
        buildPlatformArch: Je,
        buildSharpLibvipsIncludeDir: nO6,
        buildSharpLibvipsCPlusPlusDir: aO6,
        buildSharpLibvipsLibDir: sO6,
        isUnsupportedNodeRuntime: rO6,
        runtimePlatformArch: iO6,
        log: pO6,
        yarnLocator: tO6,
        spawnRebuild: eO6,
        globalLibvipsVersion: _4B,
        pkgConfigPath: x4B,
        useGlobalLibvips: AT6
    }
});