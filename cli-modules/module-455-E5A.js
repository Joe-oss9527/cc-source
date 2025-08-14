var E5A = E((H5A) => {
    Object.defineProperty(H5A, "__esModule", {
        value: !0
    });
    H5A.isStreamingPayload = void 0;
    var F1Q = W1("stream"),
        I1Q = (A) => (A === null || A === void 0 ? void 0 : A.body) instanceof F1Q.Readable || typeof ReadableStream !== "undefined" && (A === null || A === void 0 ? void 0 : A.body) instanceof ReadableStream;
    H5A.isStreamingPayload = I1Q
});