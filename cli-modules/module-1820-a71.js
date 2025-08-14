var a71 = E((Kn5, f4B) => {
    var {
        familySync: BT6,
        versionSync: QT6
    } = Zj1(), {
        runtimePlatformArch: ZT6,
        isUnsupportedNodeRuntime: b4B,
        prebuiltPlatforms: DT6,
        minimumLibvipsVersion: GT6
    } = fK0(), Rm = ZT6(), FT6 = [`../src/build/Release/sharp-${Rm}.node`, "../src/build/Release/sharp-wasm32.node", `@img/sharp-${Rm}/sharp.node`, "@img/sharp-wasm32/sharp.node"], hK0, Hj1 = [];
    for (let A of FT6) try {
        hK0 = W1(A);
        break
    } catch (B) {
        Hj1.push(B)
    }
    if (hK0) f4B.exports = hK0;
    else {
        let [A, B, Q] = ["linux", "darwin", "win32"].map((G) => Rm.startsWith(G)), Z = [`Could not load the "sharp" module using the ${Rm} runtime`];
        Hj1.forEach((G) => {
            if (G.code !== "MODULE_NOT_FOUND") Z.push(`${G.code}: ${G.message}`)
        });
        let D = Hj1.map((G) => G.message).join(" ");
        if (Z.push("Possible solutions:"), b4B()) {
            let {
                found: G,
                expected: F
            } = b4B();
            Z.push("- Please upgrade Node.js:", `    Found ${G}`, `    Requires ${F}`)
        } else if (DT6.includes(Rm)) {
            let [G, F] = Rm.split("-"), I = G.endsWith("musl") ? " --libc=musl" : "";
            Z.push("- Ensure optional dependencies can be installed:", "    npm install --include=optional sharp", "- Ensure your package manager supports multi-platform installation:", "    See https://sharp.pixelplumbing.com/install#cross-platform", "- Add platform-specific dependencies:", `    npm install --os=${G.replace("musl","")}${I} --cpu=${F} sharp`)
        } else Z.push(`- Manually install libvips >= ${GT6}`, "- Add experimental WebAssembly-based dependencies:", "    npm install --cpu=wasm32 sharp", "    npm install @img/sharp-wasm32");
        if (A && /(symbol not found|CXXABI_)/i.test(D)) try {
            let {
                config: G
            } = W1(`@img/sharp-libvips-${Rm}/package`), F = `${BT6()} ${QT6()}`, I = `${G.musl?"musl":"glibc"} ${G.musl||G.glibc}`;
            Z.push("- Update your OS:", `    Found ${F}`, `    Requires ${I}`)
        } catch (G) {}
        if (A && /\/snap\/core[0-9]{2}/.test(D)) Z.push("- Remove the Node.js Snap, which does not support native modules", "    snap remove node");
        if (B && /Incompatible library version/.test(D)) Z.push("- Update Homebrew:", "    brew update && brew upgrade vips");
        if (Hj1.some((G) => G.code === "ERR_DLOPEN_DISABLED")) Z.push("- Run Node.js without using the --no-addons flag");
        if (Q && /The specified procedure could not be found/.test(D)) Z.push("- Using the canvas package on Windows?", "    See https://sharp.pixelplumbing.com/install#canvas-and-windows", "- Check for outdated versions of sharp in the dependency tree:", "    npm ls sharp");
        throw Z.push("- Consult the installation documentation:", "    See https://sharp.pixelplumbing.com/install"), new Error(Z.join(`
`))
    }
});