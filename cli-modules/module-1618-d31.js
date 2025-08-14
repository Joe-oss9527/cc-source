var d31 = E((Ma2) => {
    Object.defineProperty(Ma2, "__esModule", {
        value: !0
    });
    Ma2.BackoffTimeout = void 0;
    var BV6 = b6(),
        QV6 = G7(),
        ZV6 = "backoff",
        DV6 = 1000,
        GV6 = 1.6,
        FV6 = 120000,
        IV6 = 0.2;

    function YV6(A, B) {
        return Math.random() * (B - A) + A
    }
    class JP1 {
        constructor(A, B) {
            if (this.callback = A, this.initialDelay = DV6, this.multiplier = GV6, this.maxDelay = FV6, this.jitter = IV6, this.running = !1, this.hasRef = !0, this.startTime = new Date, this.endTime = new Date, this.id = JP1.getNextId(), B) {
                if (B.initialDelay) this.initialDelay = B.initialDelay;
                if (B.multiplier) this.multiplier = B.multiplier;
                if (B.jitter) this.jitter = B.jitter;
                if (B.maxDelay) this.maxDelay = B.maxDelay
            }
            this.trace("constructed initialDelay=" + this.initialDelay + " multiplier=" + this.multiplier + " jitter=" + this.jitter + " maxDelay=" + this.maxDelay), this.nextDelay = this.initialDelay, this.timerId = setTimeout(() => {}, 0), clearTimeout(this.timerId)
        }
        static getNextId() {
            return this.nextId++
        }
        trace(A) {
            QV6.trace(BV6.LogVerbosity.DEBUG, ZV6, "{" + this.id + "} " + A)
        }
        runTimer(A) {
            var B, Q;
            if (this.trace("runTimer(delay=" + A + ")"), this.endTime = this.startTime, this.endTime.setMilliseconds(this.endTime.getMilliseconds() + A), clearTimeout(this.timerId), this.timerId = setTimeout(() => {
                    this.trace("timer fired"), this.running = !1, this.callback()
                }, A), !this.hasRef)(Q = (B = this.timerId).unref) === null || Q === void 0 || Q.call(B)
        }
        runOnce() {
            this.trace("runOnce()"), this.running = !0, this.startTime = new Date, this.runTimer(this.nextDelay);
            let A = Math.min(this.nextDelay * this.multiplier, this.maxDelay),
                B = A * this.jitter;
            this.nextDelay = A + YV6(-B, B)
        }
        stop() {
            this.trace("stop()"), clearTimeout(this.timerId), this.running = !1
        }
        reset() {
            if (this.trace("reset() running=" + this.running), this.nextDelay = this.initialDelay, this.running) {
                let A = new Date,
                    B = this.startTime;
                if (B.setMilliseconds(B.getMilliseconds() + this.nextDelay), clearTimeout(this.timerId), A < B) this.runTimer(B.getTime() - A.getTime());
                else this.running = !1
            }
        }
        isRunning() {
            return this.running
        }
        ref() {
            var A, B;
            this.hasRef = !0, (B = (A = this.timerId).ref) === null || B === void 0 || B.call(A)
        }
        unref() {
            var A, B;
            this.hasRef = !1, (B = (A = this.timerId).unref) === null || B === void 0 || B.call(A)
        }
        getEndTime() {
            return this.endTime
        }
    }
    Ma2.BackoffTimeout = JP1;
    JP1.nextId = 0
});