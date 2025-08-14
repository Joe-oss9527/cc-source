var Cy = E((W1A) => {
    Object.defineProperty(W1A, "__esModule", {
        value: !0
    });
    W1A.isBlob = W1A.isReadableStream = void 0;
    var Of9 = (A) => {
        var B;
        return typeof ReadableStream === "function" && (((B = A === null || A === void 0 ? void 0 : A.constructor) === null || B === void 0 ? void 0 : B.name) === ReadableStream.name || A instanceof ReadableStream)
    };
    W1A.isReadableStream = Of9;
    var Tf9 = (A) => {
        var B;
        return typeof Blob === "function" && (((B = A === null || A === void 0 ? void 0 : A.constructor) === null || B === void 0 ? void 0 : B.name) === Blob.name || A instanceof Blob)
    };
    W1A.isBlob = Tf9
});