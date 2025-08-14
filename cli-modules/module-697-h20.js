var h20 = E((NxA) => {
    Object.defineProperty(NxA, "__esModule", {
        value: !0
    });
    NxA.reportUnhandledError = void 0;
    var bgQ = Ha(),
        fgQ = f20();

    function hgQ(A) {
        fgQ.timeoutProvider.setTimeout(function() {
            var B = bgQ.config.onUnhandledError;
            if (B) B(A);
            else throw A
        })
    }
    NxA.reportUnhandledError = hgQ
});