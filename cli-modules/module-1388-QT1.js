var QT1 = E((FT2) => {
    Object.defineProperty(FT2, "__esModule", {
        value: !0
    });
    FT2.NonRecordingSpan = void 0;
    var Zt4 = BT1();
    class GT2 {
        constructor(A = Zt4.INVALID_SPAN_CONTEXT) {
            this._spanContext = A
        }
        spanContext() {
            return this._spanContext
        }
        setAttribute(A, B) {
            return this
        }
        setAttributes(A) {
            return this
        }
        addEvent(A, B) {
            return this
        }
        addLink(A) {
            return this
        }
        addLinks(A) {
            return this
        }
        setStatus(A) {
            return this
        }
        updateName(A) {
            return this
        }
        end(A) {}
        isRecording() {
            return !1
        }
        recordException(A, B) {}
    }
    FT2.NonRecordingSpan = GT2
});