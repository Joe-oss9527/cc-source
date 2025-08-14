var ul1 = E((Fc0) => {
    Object.defineProperty(Fc0, "__esModule", {
        value: !0
    });
    var Dc0 = W1("path"),
        iU9 = EA();

    function Gc0(A) {
        return A.replace(/^[A-Z]:/, "").replace(/\\/g, "/")
    }

    function nU9(A = process.argv[1] ? iU9.dirname(process.argv[1]) : process.cwd(), B = Dc0.sep === "\\") {
        let Q = B ? Gc0(A) : A;
        return (Z) => {
            if (!Z) return;
            let D = B ? Gc0(Z) : Z,
                {
                    dir: G,
                    base: F,
                    ext: I
                } = Dc0.posix.parse(D);
            if (I === ".js" || I === ".mjs" || I === ".cjs") F = F.slice(0, I.length * -1);
            if (!G) G = ".";
            let Y = G.lastIndexOf("/node_modules");
            if (Y > -1) return `${G.slice(Y+14).replace(/\//g,".")}:${F}`;
            if (G.startsWith(Q)) {
                let W = G.slice(Q.length + 1).replace(/\//g, ".");
                if (W) W += ":";
                return W += F, W
            }
            return F
        }
    }
    Fc0.createGetModuleFromFilename = nU9
});