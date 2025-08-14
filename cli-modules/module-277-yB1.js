var yB1 = E((In8, ja0) => {
    ja0.exports = (A, B = process.argv) => {
        let Q = A.startsWith("-") ? "" : A.length === 1 ? "-" : "--",
            Z = B.indexOf(Q + A),
            D = B.indexOf("--");
        return Z !== -1 && (D === -1 || Z < D)
    }
});