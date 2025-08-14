var XP1 = E((Ta2) => {
    Object.defineProperty(Ta2, "__esModule", {
        value: !0
    });
    Ta2.ChildLoadBalancerHandler = void 0;
    var WV6 = Fm(),
        JV6 = NE(),
        XV6 = "child_load_balancer_helper";
    class Oa2 {
        constructor(A) {
            this.channelControlHelper = A, this.currentChild = null, this.pendingChild = null, this.latestConfig = null, this.ChildPolicyHelper = class {
                constructor(B) {
                    this.parent = B, this.child = null
                }
                createSubchannel(B, Q) {
                    return this.parent.channelControlHelper.createSubchannel(B, Q)
                }
                updateState(B, Q, Z) {
                    var D;
                    if (this.calledByPendingChild()) {
                        if (B === JV6.ConnectivityState.CONNECTING) return;
                        (D = this.parent.currentChild) === null || D === void 0 || D.destroy(), this.parent.currentChild = this.parent.pendingChild, this.parent.pendingChild = null
                    } else if (!this.calledByCurrentChild()) return;
                    this.parent.channelControlHelper.updateState(B, Q, Z)
                }
                requestReresolution() {
                    var B;
                    let Q = (B = this.parent.pendingChild) !== null && B !== void 0 ? B : this.parent.currentChild;
                    if (this.child === Q) this.parent.channelControlHelper.requestReresolution()
                }
                setChild(B) {
                    this.child = B
                }
                addChannelzChild(B) {
                    this.parent.channelControlHelper.addChannelzChild(B)
                }
                removeChannelzChild(B) {
                    this.parent.channelControlHelper.removeChannelzChild(B)
                }
                calledByPendingChild() {
                    return this.child === this.parent.pendingChild
                }
                calledByCurrentChild() {
                    return this.child === this.parent.currentChild
                }
            }
        }
        configUpdateRequiresNewPolicyInstance(A, B) {
            return A.getLoadBalancerName() !== B.getLoadBalancerName()
        }
        updateAddressList(A, B, Q) {
            let Z;
            if (this.currentChild === null || this.latestConfig === null || this.configUpdateRequiresNewPolicyInstance(this.latestConfig, B)) {
                let D = new this.ChildPolicyHelper(this),
                    G = WV6.createLoadBalancer(B, D);
                if (D.setChild(G), this.currentChild === null) this.currentChild = G, Z = this.currentChild;
                else {
                    if (this.pendingChild) this.pendingChild.destroy();
                    this.pendingChild = G, Z = this.pendingChild
                }
            } else if (this.pendingChild === null) Z = this.currentChild;
            else Z = this.pendingChild;
            this.latestConfig = B, Z.updateAddressList(A, B, Q)
        }
        exitIdle() {
            if (this.currentChild) {
                if (this.currentChild.exitIdle(), this.pendingChild) this.pendingChild.exitIdle()
            }
        }
        resetBackoff() {
            if (this.currentChild) {
                if (this.currentChild.resetBackoff(), this.pendingChild) this.pendingChild.resetBackoff()
            }
        }
        destroy() {
            if (this.currentChild) this.currentChild.destroy(), this.currentChild = null;
            if (this.pendingChild) this.pendingChild.destroy(), this.pendingChild = null
        }
        getTypeName() {
            return XV6
        }
    }
    Ta2.ChildLoadBalancerHandler = Oa2
});