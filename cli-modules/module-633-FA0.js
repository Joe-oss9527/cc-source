var FA0 = E((U45, rTA) => {
    var YjQ = W1("node:assert"),
        {
            ResponseStatusCodeError: iTA
        } = E5(),
        {
            chunksDecode: nTA
        } = GA0();
    async function WjQ({
        callback: A,
        body: B,
        contentType: Q,
        statusCode: Z,
        statusMessage: D,
        headers: G
    }) {
        YjQ(B);
        let F = [],
            I = 0;
        try {
            for await (let X of B) if (F.push(X), I += X.length, I > 131072) {
                F = [], I = 0;
                break
            }
        } catch {
            F = [], I = 0
        }
        let Y = `Response status code ${Z}${D?`: ${D}`:""}`;
        if (Z === 204 || !Q || !I) {
            queueMicrotask(() => A(new iTA(Y, Z, G)));
            return
        }
        let W = Error.stackTraceLimit;
        Error.stackTraceLimit = 0;
        let J;
        try {
            if (aTA(Q)) J = JSON.parse(nTA(F, I));
            else if (sTA(Q)) J = nTA(F, I)
        } catch {} finally {
            Error.stackTraceLimit = W
        }
        queueMicrotask(() => A(new iTA(Y, Z, G, J)))
    }
    var aTA = (A) => {
            return A.length > 15 && A[11] === "/" && A[0] === "a" && A[1] === "p" && A[2] === "p" && A[3] === "l" && A[4] === "i" && A[5] === "c" && A[6] === "a" && A[7] === "t" && A[8] === "i" && A[9] === "o" && A[10] === "n" && A[12] === "j" && A[13] === "s" && A[14] === "o" && A[15] === "n"
        },
        sTA = (A) => {
            return A.length > 4 && A[4] === "/" && A[0] === "t" && A[1] === "e" && A[2] === "x" && A[3] === "t"
        };
    rTA.exports = {
        getResolveErrorBodyCallback: WjQ,
        isContentTypeApplicationJson: aTA,
        isContentTypeText: sTA
    }
});