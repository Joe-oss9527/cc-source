var $w0 = E((Q$B) => {
    Object.defineProperty(Q$B, "__esModule", {
        value: !0
    });
    Q$B.GCPEnv = void 0;
    Q$B.clear = k28;
    Q$B.getEnv = _28;
    var B$B = bD1(),
        WS;
    (function(A) {
        A.APP_ENGINE = "APP_ENGINE", A.KUBERNETES_ENGINE = "KUBERNETES_ENGINE", A.CLOUD_FUNCTIONS = "CLOUD_FUNCTIONS", A.COMPUTE_ENGINE = "COMPUTE_ENGINE", A.CLOUD_RUN = "CLOUD_RUN", A.NONE = "NONE"
    })(WS || (Q$B.GCPEnv = WS = {}));
    var uD1;

    function k28() {
        uD1 = void 0
    }
    async function _28() {
        if (uD1) return uD1;
        return uD1 = x28(), uD1
    }
    async function x28() {
        let A = WS.NONE;
        if (v28()) A = WS.APP_ENGINE;
        else if (b28()) A = WS.CLOUD_FUNCTIONS;
        else if (await g28())
            if (await h28()) A = WS.KUBERNETES_ENGINE;
            else if (f28()) A = WS.CLOUD_RUN;
        else A = WS.COMPUTE_ENGINE;
        else A = WS.NONE;
        return A
    }

    function v28() {
        return !!(process.env.GAE_SERVICE || process.env.GAE_MODULE_NAME)
    }

    function b28() {
        return !!(process.env.FUNCTION_NAME || process.env.FUNCTION_TARGET)
    }

    function f28() {
        return !!process.env.K_CONFIGURATION
    }
    async function h28() {
        try {
            return await B$B.instance("attributes/cluster-name"), !0
        } catch (A) {
            return !1
        }
    }
    async function g28() {
        return B$B.isAvailable()
    }
});