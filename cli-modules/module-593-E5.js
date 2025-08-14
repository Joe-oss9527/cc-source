var E5 = E((kQ5, mLA) => {
    class CD extends Error {
        constructor(A) {
            super(A);
            this.name = "UndiciError", this.code = "UND_ERR"
        }
    }
    class $LA extends CD {
        constructor(A) {
            super(A);
            this.name = "ConnectTimeoutError", this.message = A || "Connect Timeout Error", this.code = "UND_ERR_CONNECT_TIMEOUT"
        }
    }
    class qLA extends CD {
        constructor(A) {
            super(A);
            this.name = "HeadersTimeoutError", this.message = A || "Headers Timeout Error", this.code = "UND_ERR_HEADERS_TIMEOUT"
        }
    }
    class NLA extends CD {
        constructor(A) {
            super(A);
            this.name = "HeadersOverflowError", this.message = A || "Headers Overflow Error", this.code = "UND_ERR_HEADERS_OVERFLOW"
        }
    }
    class LLA extends CD {
        constructor(A) {
            super(A);
            this.name = "BodyTimeoutError", this.message = A || "Body Timeout Error", this.code = "UND_ERR_BODY_TIMEOUT"
        }
    }
    class MLA extends CD {
        constructor(A, B, Q, Z) {
            super(A);
            this.name = "ResponseStatusCodeError", this.message = A || "Response Status Code Error", this.code = "UND_ERR_RESPONSE_STATUS_CODE", this.body = Z, this.status = B, this.statusCode = B, this.headers = Q
        }
    }
    class RLA extends CD {
        constructor(A) {
            super(A);
            this.name = "InvalidArgumentError", this.message = A || "Invalid Argument Error", this.code = "UND_ERR_INVALID_ARG"
        }
    }
    class OLA extends CD {
        constructor(A) {
            super(A);
            this.name = "InvalidReturnValueError", this.message = A || "Invalid Return Value Error", this.code = "UND_ERR_INVALID_RETURN_VALUE"
        }
    }
    class h10 extends CD {
        constructor(A) {
            super(A);
            this.name = "AbortError", this.message = A || "The operation was aborted"
        }
    }
    class TLA extends h10 {
        constructor(A) {
            super(A);
            this.name = "AbortError", this.message = A || "Request aborted", this.code = "UND_ERR_ABORTED"
        }
    }
    class PLA extends CD {
        constructor(A) {
            super(A);
            this.name = "InformationalError", this.message = A || "Request information", this.code = "UND_ERR_INFO"
        }
    }
    class SLA extends CD {
        constructor(A) {
            super(A);
            this.name = "RequestContentLengthMismatchError", this.message = A || "Request body length does not match content-length header", this.code = "UND_ERR_REQ_CONTENT_LENGTH_MISMATCH"
        }
    }
    class jLA extends CD {
        constructor(A) {
            super(A);
            this.name = "ResponseContentLengthMismatchError", this.message = A || "Response body length does not match content-length header", this.code = "UND_ERR_RES_CONTENT_LENGTH_MISMATCH"
        }
    }
    class yLA extends CD {
        constructor(A) {
            super(A);
            this.name = "ClientDestroyedError", this.message = A || "The client is destroyed", this.code = "UND_ERR_DESTROYED"
        }
    }
    class kLA extends CD {
        constructor(A) {
            super(A);
            this.name = "ClientClosedError", this.message = A || "The client is closed", this.code = "UND_ERR_CLOSED"
        }
    }
    class _LA extends CD {
        constructor(A, B) {
            super(A);
            this.name = "SocketError", this.message = A || "Socket error", this.code = "UND_ERR_SOCKET", this.socket = B
        }
    }
    class xLA extends CD {
        constructor(A) {
            super(A);
            this.name = "NotSupportedError", this.message = A || "Not supported error", this.code = "UND_ERR_NOT_SUPPORTED"
        }
    }
    class vLA extends CD {
        constructor(A) {
            super(A);
            this.name = "MissingUpstreamError", this.message = A || "No upstream has been added to the BalancedPool", this.code = "UND_ERR_BPL_MISSING_UPSTREAM"
        }
    }
    class bLA extends Error {
        constructor(A, B, Q) {
            super(A);
            this.name = "HTTPParserError", this.code = B ? `HPE_${B}` : void 0, this.data = Q ? Q.toString() : void 0
        }
    }
    class fLA extends CD {
        constructor(A) {
            super(A);
            this.name = "ResponseExceededMaxSizeError", this.message = A || "Response content exceeded max size", this.code = "UND_ERR_RES_EXCEEDED_MAX_SIZE"
        }
    }
    class hLA extends CD {
        constructor(A, B, {
            headers: Q,
            data: Z
        }) {
            super(A);
            this.name = "RequestRetryError", this.message = A || "Request retry error", this.code = "UND_ERR_REQ_RETRY", this.statusCode = B, this.data = Z, this.headers = Q
        }
    }
    class gLA extends CD {
        constructor(A, B, {
            headers: Q,
            data: Z
        }) {
            super(A);
            this.name = "ResponseError", this.message = A || "Response error", this.code = "UND_ERR_RESPONSE", this.statusCode = B, this.data = Z, this.headers = Q
        }
    }
    class uLA extends CD {
        constructor(A, B, Q) {
            super(B, {
                cause: A,
                ...Q ?? {}
            });
            this.name = "SecureProxyConnectionError", this.message = B || "Secure Proxy Connection failed", this.code = "UND_ERR_PRX_TLS", this.cause = A
        }
    }
    mLA.exports = {
        AbortError: h10,
        HTTPParserError: bLA,
        UndiciError: CD,
        HeadersTimeoutError: qLA,
        HeadersOverflowError: NLA,
        BodyTimeoutError: LLA,
        RequestContentLengthMismatchError: SLA,
        ConnectTimeoutError: $LA,
        ResponseStatusCodeError: MLA,
        InvalidArgumentError: RLA,
        InvalidReturnValueError: OLA,
        RequestAbortedError: TLA,
        ClientDestroyedError: yLA,
        ClientClosedError: kLA,
        InformationalError: PLA,
        SocketError: _LA,
        NotSupportedError: xLA,
        ResponseContentLengthMismatchError: jLA,
        BalancedPoolMissingUpstreamError: vLA,
        ResponseExceededMaxSizeError: fLA,
        RequestRetryError: hLA,
        ResponseError: gLA,
        SecureProxyConnectionError: uLA
    }
});