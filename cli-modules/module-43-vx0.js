var vx0 = E((xx0) => {
    Object.defineProperty(xx0, "__esModule", {
        value: !0
    });

    function jx0(A, B) {
        let Q = 0;
        for (let Z = A.length - 1; Z >= 0; Z--) {
            let D = A[Z];
            if (D === ".") A.splice(Z, 1);
            else if (D === "..") A.splice(Z, 1), Q++;
            else if (Q) A.splice(Z, 1), Q--
        }
        if (B)
            for (; Q--; Q) A.unshift("..");
        return A
    }
    var zB9 = /^(\S+:\\|\/?)([\s\S]*?)((?:\.{1,2}|[^/\\]+?|)(\.[^./\\]*|))(?:[/\\]*)$/;

    function yx0(A) {
        let B = A.length > 1024 ? `<truncated>${A.slice(-1024)}` : A,
            Q = zB9.exec(B);
        return Q ? Q.slice(1) : []
    }

    function md1(...A) {
        let B = "",
            Q = !1;
        for (let Z = A.length - 1; Z >= -1 && !Q; Z--) {
            let D = Z >= 0 ? A[Z] : "/";
            if (!D) continue;
            B = `${D}/${B}`, Q = D.charAt(0) === "/"
        }
        return B = jx0(B.split("/").filter((Z) => !!Z), !Q).join("/"), (Q ? "/" : "") + B || "."
    }

    function Sx0(A) {
        let B = 0;
        for (; B < A.length; B++)
            if (A[B] !== "") break;
        let Q = A.length - 1;
        for (; Q >= 0; Q--)
            if (A[Q] !== "") break;
        if (B > Q) return [];
        return A.slice(B, Q - B + 1)
    }

    function EB9(A, B) {
        A = md1(A).slice(1), B = md1(B).slice(1);
        let Q = Sx0(A.split("/")),
            Z = Sx0(B.split("/")),
            D = Math.min(Q.length, Z.length),
            G = D;
        for (let I = 0; I < D; I++)
            if (Q[I] !== Z[I]) {
                G = I;
                break
            } let F = [];
        for (let I = G; I < Q.length; I++) F.push("..");
        return F = F.concat(Z.slice(G)), F.join("/")
    }

    function kx0(A) {
        let B = _x0(A),
            Q = A.slice(-1) === "/",
            Z = jx0(A.split("/").filter((D) => !!D), !B).join("/");
        if (!Z && !B) Z = ".";
        if (Z && Q) Z += "/";
        return (B ? "/" : "") + Z
    }

    function _x0(A) {
        return A.charAt(0) === "/"
    }

    function UB9(...A) {
        return kx0(A.join("/"))
    }

    function wB9(A) {
        let B = yx0(A),
            Q = B[0],
            Z = B[1];
        if (!Q && !Z) return ".";
        if (Z) Z = Z.slice(0, Z.length - 1);
        return Q + Z
    }

    function $B9(A, B) {
        let Q = yx0(A)[2];
        if (B && Q.slice(B.length * -1) === B) Q = Q.slice(0, Q.length - B.length);
        return Q
    }
    xx0.basename = $B9;
    xx0.dirname = wB9;
    xx0.isAbsolute = _x0;
    xx0.join = UB9;
    xx0.normalizePath = kx0;
    xx0.relative = EB9;
    xx0.resolve = md1
});