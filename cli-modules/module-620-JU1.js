var JU1 = E((G45, MOA) => {
    var IPQ = WU1();

    function YPQ({
        maxRedirections: A
    }) {
        return (B) => {
            return function Q(Z, D) {
                let {
                    maxRedirections: G = A
                } = Z;
                if (!G) return B(Z, D);
                let F = new IPQ(B, G, Z, D);
                return Z = {
                    ...Z,
                    maxRedirections: 0
                }, B(Z, F)
            }
        }
    }
    MOA.exports = YPQ
});