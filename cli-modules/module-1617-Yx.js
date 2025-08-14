var Yx = E((Na2) => {
    Object.defineProperty(Na2, "__esModule", {
        value: !0
    });
    Na2.QueuePicker = Na2.UnavailablePicker = Na2.PickResultType = void 0;
    var oX6 = GJ(),
        tX6 = b6(),
        WP1;
    (function(A) {
        A[A.COMPLETE = 0] = "COMPLETE", A[A.QUEUE = 1] = "QUEUE", A[A.TRANSIENT_FAILURE = 2] = "TRANSIENT_FAILURE", A[A.DROP = 3] = "DROP"
    })(WP1 || (Na2.PickResultType = WP1 = {}));
    class $a2 {
        constructor(A) {
            this.status = Object.assign({
                code: tX6.Status.UNAVAILABLE,
                details: "No connection established",
                metadata: new oX6.Metadata
            }, A)
        }
        pick(A) {
            return {
                pickResultType: WP1.TRANSIENT_FAILURE,
                subchannel: null,
                status: this.status,
                onCallStarted: null,
                onCallEnded: null
            }
        }
    }
    Na2.UnavailablePicker = $a2;
    class qa2 {
        constructor(A, B) {
            this.loadBalancer = A, this.childPicker = B, this.calledExitIdle = !1
        }
        pick(A) {
            if (!this.calledExitIdle) process.nextTick(() => {
                this.loadBalancer.exitIdle()
            }), this.calledExitIdle = !0;
            if (this.childPicker) return this.childPicker.pick(A);
            else return {
                pickResultType: WP1.QUEUE,
                subchannel: null,
                status: null,
                onCallStarted: null,
                onCallEnded: null
            }
        }
    }
    Na2.QueuePicker = qa2
});