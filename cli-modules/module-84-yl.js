var yl = E((_b0) => {
    Object.defineProperty(_b0, "__esModule", {
        value: !0
    });
    _b0.SpanStatus = void 0;
    (function(A) {
        A.Ok = "ok";
        let Q = "deadline_exceeded";
        A.DeadlineExceeded = Q;
        let Z = "unauthenticated";
        A.Unauthenticated = Z;
        let D = "permission_denied";
        A.PermissionDenied = D;
        let G = "not_found";
        A.NotFound = G;
        let F = "resource_exhausted";
        A.ResourceExhausted = F;
        let I = "invalid_argument";
        A.InvalidArgument = I;
        let Y = "unimplemented";
        A.Unimplemented = Y;
        let W = "unavailable";
        A.Unavailable = W;
        let J = "internal_error";
        A.InternalError = J;
        let X = "unknown_error";
        A.UnknownError = X;
        let V = "cancelled";
        A.Cancelled = V;
        let K = "already_exists";
        A.AlreadyExists = K;
        let C = "failed_precondition";
        A.FailedPrecondition = C;
        let H = "aborted";
        A.Aborted = H;
        let z = "out_of_range";
        A.OutOfRange = z;
        let $ = "data_loss";
        A.DataLoss = $
    })(_b0.SpanStatus || (_b0.SpanStatus = {}));

    function Mc1(A) {
        if (A < 400 && A >= 100) return "ok";
        if (A >= 400 && A < 500) switch (A) {
            case 401:
                return "unauthenticated";
            case 403:
                return "permission_denied";
            case 404:
                return "not_found";
            case 409:
                return "already_exists";
            case 413:
                return "failed_precondition";
            case 429:
                return "resource_exhausted";
            default:
                return "invalid_argument"
        }
        if (A >= 500 && A < 600) switch (A) {
            case 501:
                return "unimplemented";
            case 503:
                return "unavailable";
            case 504:
                return "deadline_exceeded";
            default:
                return "internal_error"
        }
        return "unknown_error"
    }
    var qZ9 = Mc1;

    function NZ9(A, B) {
        A.setTag("http.status_code", String(B)), A.setData("http.response.status_code", B);
        let Q = Mc1(B);
        if (Q !== "unknown_error") A.setStatus(Q)
    }
    _b0.getSpanStatusFromHttpCode = Mc1;
    _b0.setHttpStatus = NZ9;
    _b0.spanStatusfromHttpCode = qZ9
});