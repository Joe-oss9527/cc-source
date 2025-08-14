var Mf1 = E((hK8) => {
    var RM0 = YW(),
        BxB = P01(),
        xK8 = Nf1(),
        DH = RD(),
        QxB = LM0(),
        vK8 = MM0(),
        jS = hK8.elements = {},
        hF1 = Object.create(null);
    hK8.createElement = function(A, B, Q) {
        var Z = hF1[B] || fK8;
        return new Z(A, B, Q)
    };

    function AB(A) {
        return vK8(A, T9, jS, hF1)
    }

    function OD(A) {
        return {
            get: function() {
                var B = this._getattr(A);
                if (B === null) return "";
                var Q = this.doc._resolve(B);
                return Q === null ? B : Q
            },
            set: function(B) {
                this._setattr(A, B)
            }
        }
    }

    function Lf1(A) {
        return {
            get: function() {
                var B = this._getattr(A);
                if (B === null) return null;
                if (B.toLowerCase() === "use-credentials") return "use-credentials";
                return "anonymous"
            },
            set: function(B) {
                if (B === null || B === void 0) this.removeAttribute(A);
                else this._setattr(A, B)
            }
        }
    }
    var j01 = {
            type: ["", "no-referrer", "no-referrer-when-downgrade", "same-origin", "origin", "strict-origin", "origin-when-cross-origin", "strict-origin-when-cross-origin", "unsafe-url"],
            missing: ""
        },
        bK8 = {
            A: !0,
            LINK: !0,
            BUTTON: !0,
            INPUT: !0,
            SELECT: !0,
            TEXTAREA: !0,
            COMMAND: !0
        },
        i$ = function(A, B, Q) {
            T9.call(this, A, B, Q), this._form = null
        },
        T9 = hK8.HTMLElement = AB({
            superclass: BxB,
            name: "HTMLElement",
            ctor: function A(B, Q, Z) {
                BxB.call(this, B, Q, DH.NAMESPACE.HTML, Z)
            },
            props: {
                dangerouslySetInnerHTML: {
                    set: function(A) {
                        this._innerHTML = A
                    }
                },
                innerHTML: {
                    get: function() {
                        return this.serialize()
                    },
                    set: function(A) {
                        var B = this.ownerDocument.implementation.mozHTMLParser(this.ownerDocument._address, this);
                        B.parse(A === null ? "" : String(A), !0);
                        var Q = this instanceof hF1.template ? this.content : this;
                        while (Q.hasChildNodes()) Q.removeChild(Q.firstChild);
                        Q.appendChild(B._asDocumentFragment())
                    }
                },
                style: {
                    get: function() {
                        if (!this._style) this._style = new xK8(this);
                        return this._style
                    },
                    set: function(A) {
                        if (A === null || A === void 0) A = "";
                        this._setattr("style", String(A))
                    }
                },
                blur: {
                    value: function() {}
                },
                focus: {
                    value: function() {}
                },
                forceSpellCheck: {
                    value: function() {}
                },
                click: {
                    value: function() {
                        if (this._click_in_progress) return;
                        this._click_in_progress = !0;
                        try {
                            if (this._pre_click_activation_steps) this._pre_click_activation_steps();
                            var A = this.ownerDocument.createEvent("MouseEvent");
                            A.initMouseEvent("click", !0, !0, this.ownerDocument.defaultView, 1, 0, 0, 0, 0, !1, !1, !1, !1, 0, null);
                            var B = this.dispatchEvent(A);
                            if (B) {
                                if (this._post_click_activation_steps) this._post_click_activation_steps(A)
                            } else if (this._cancelled_activation_steps) this._cancelled_activation_steps()
                        } finally {
                            this._click_in_progress = !1
                        }
                    }
                },
                submit: {
                    value: DH.nyi
                }
            },
            attributes: {
                title: String,
                lang: String,
                dir: {
                    type: ["ltr", "rtl", "auto"],
                    missing: ""
                },
                draggable: {
                    type: ["true", "false"],
                    treatNullAsEmptyString: !0
                },
                spellcheck: {
                    type: ["true", "false"],
                    missing: ""
                },
                enterKeyHint: {
                    type: ["enter", "done", "go", "next", "previous", "search", "send"],
                    missing: ""
                },
                autoCapitalize: {
                    type: ["off", "on", "none", "sentences", "words", "characters"],
                    missing: ""
                },
                autoFocus: Boolean,
                accessKey: String,
                nonce: String,
                hidden: Boolean,
                translate: {
                    type: ["no", "yes"],
                    missing: ""
                },
                tabIndex: {
                    type: "long",
                    default: function() {
                        if (this.tagName in bK8 || this.contentEditable) return 0;
                        else return -1
                    }
                }
            },
            events: ["abort", "canplay", "canplaythrough", "change", "click", "contextmenu", "cuechange", "dblclick", "drag", "dragend", "dragenter", "dragleave", "dragover", "dragstart", "drop", "durationchange", "emptied", "ended", "input", "invalid", "keydown", "keypress", "keyup", "loadeddata", "loadedmetadata", "loadstart", "mousedown", "mousemove", "mouseout", "mouseover", "mouseup", "mousewheel", "pause", "play", "playing", "progress", "ratechange", "readystatechange", "reset", "seeked", "seeking", "select", "show", "stalled", "submit", "suspend", "timeupdate", "volumechange", "waiting", "blur", "error", "focus", "load", "scroll"]
        }),
        fK8 = AB({
            name: "HTMLUnknownElement",
            ctor: function A(B, Q, Z) {
                T9.call(this, B, Q, Z)
            }
        }),
        n$ = {
            form: {
                get: function() {
                    return this._form
                }
            }
        };
    AB({
        tag: "a",
        name: "HTMLAnchorElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        props: {
            _post_click_activation_steps: {
                value: function(A) {
                    if (this.href) this.ownerDocument.defaultView.location = this.href
                }
            }
        },
        attributes: {
            href: OD,
            ping: String,
            download: String,
            target: String,
            rel: String,
            media: String,
            hreflang: String,
            type: String,
            referrerPolicy: j01,
            coords: String,
            charset: String,
            name: String,
            rev: String,
            shape: String
        }
    });
    QxB._inherit(hF1.a.prototype);
    AB({
        tag: "area",
        name: "HTMLAreaElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            alt: String,
            target: String,
            download: String,
            rel: String,
            media: String,
            href: OD,
            hreflang: String,
            type: String,
            shape: String,
            coords: String,
            ping: String,
            referrerPolicy: j01,
            noHref: Boolean
        }
    });
    QxB._inherit(hF1.area.prototype);
    AB({
        tag: "br",
        name: "HTMLBRElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            clear: String
        }
    });
    AB({
        tag: "base",
        name: "HTMLBaseElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            target: String
        }
    });
    AB({
        tag: "body",
        name: "HTMLBodyElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        events: ["afterprint", "beforeprint", "beforeunload", "blur", "error", "focus", "hashchange", "load", "message", "offline", "online", "pagehide", "pageshow", "popstate", "resize", "scroll", "storage", "unload"],
        attributes: {
            text: {
                type: String,
                treatNullAsEmptyString: !0
            },
            link: {
                type: String,
                treatNullAsEmptyString: !0
            },
            vLink: {
                type: String,
                treatNullAsEmptyString: !0
            },
            aLink: {
                type: String,
                treatNullAsEmptyString: !0
            },
            bgColor: {
                type: String,
                treatNullAsEmptyString: !0
            },
            background: String
        }
    });
    AB({
        tag: "button",
        name: "HTMLButtonElement",
        ctor: function A(B, Q, Z) {
            i$.call(this, B, Q, Z)
        },
        props: n$,
        attributes: {
            name: String,
            value: String,
            disabled: Boolean,
            autofocus: Boolean,
            type: {
                type: ["submit", "reset", "button", "menu"],
                missing: "submit"
            },
            formTarget: String,
            formAction: OD,
            formNoValidate: Boolean,
            formMethod: {
                type: ["get", "post", "dialog"],
                invalid: "get",
                missing: ""
            },
            formEnctype: {
                type: ["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"],
                invalid: "application/x-www-form-urlencoded",
                missing: ""
            }
        }
    });
    AB({
        tag: "dl",
        name: "HTMLDListElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            compact: Boolean
        }
    });
    AB({
        tag: "data",
        name: "HTMLDataElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            value: String
        }
    });
    AB({
        tag: "datalist",
        name: "HTMLDataListElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        }
    });
    AB({
        tag: "details",
        name: "HTMLDetailsElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            open: Boolean
        }
    });
    AB({
        tag: "div",
        name: "HTMLDivElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            align: String
        }
    });
    AB({
        tag: "embed",
        name: "HTMLEmbedElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            src: OD,
            type: String,
            width: String,
            height: String,
            align: String,
            name: String
        }
    });
    AB({
        tag: "fieldset",
        name: "HTMLFieldSetElement",
        ctor: function A(B, Q, Z) {
            i$.call(this, B, Q, Z)
        },
        props: n$,
        attributes: {
            disabled: Boolean,
            name: String
        }
    });
    AB({
        tag: "form",
        name: "HTMLFormElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            action: String,
            autocomplete: {
                type: ["on", "off"],
                missing: "on"
            },
            name: String,
            acceptCharset: {
                name: "accept-charset"
            },
            target: String,
            noValidate: Boolean,
            method: {
                type: ["get", "post", "dialog"],
                invalid: "get",
                missing: "get"
            },
            enctype: {
                type: ["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"],
                invalid: "application/x-www-form-urlencoded",
                missing: "application/x-www-form-urlencoded"
            },
            encoding: {
                name: "enctype",
                type: ["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"],
                invalid: "application/x-www-form-urlencoded",
                missing: "application/x-www-form-urlencoded"
            }
        }
    });
    AB({
        tag: "hr",
        name: "HTMLHRElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            align: String,
            color: String,
            noShade: Boolean,
            size: String,
            width: String
        }
    });
    AB({
        tag: "head",
        name: "HTMLHeadElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        }
    });
    AB({
        tags: ["h1", "h2", "h3", "h4", "h5", "h6"],
        name: "HTMLHeadingElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            align: String
        }
    });
    AB({
        tag: "html",
        name: "HTMLHtmlElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            xmlns: OD,
            version: String
        }
    });
    AB({
        tag: "iframe",
        name: "HTMLIFrameElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            src: OD,
            srcdoc: String,
            name: String,
            width: String,
            height: String,
            seamless: Boolean,
            allow: Boolean,
            allowFullscreen: Boolean,
            allowUserMedia: Boolean,
            allowPaymentRequest: Boolean,
            referrerPolicy: j01,
            loading: {
                type: ["eager", "lazy"],
                treatNullAsEmptyString: !0
            },
            align: String,
            scrolling: String,
            frameBorder: String,
            longDesc: OD,
            marginHeight: {
                type: String,
                treatNullAsEmptyString: !0
            },
            marginWidth: {
                type: String,
                treatNullAsEmptyString: !0
            }
        }
    });
    AB({
        tag: "img",
        name: "HTMLImageElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            alt: String,
            src: OD,
            srcset: String,
            crossOrigin: Lf1,
            useMap: String,
            isMap: Boolean,
            sizes: String,
            height: {
                type: "unsigned long",
                default: 0
            },
            width: {
                type: "unsigned long",
                default: 0
            },
            referrerPolicy: j01,
            loading: {
                type: ["eager", "lazy"],
                missing: ""
            },
            name: String,
            lowsrc: OD,
            align: String,
            hspace: {
                type: "unsigned long",
                default: 0
            },
            vspace: {
                type: "unsigned long",
                default: 0
            },
            longDesc: OD,
            border: {
                type: String,
                treatNullAsEmptyString: !0
            }
        }
    });
    AB({
        tag: "input",
        name: "HTMLInputElement",
        ctor: function A(B, Q, Z) {
            i$.call(this, B, Q, Z)
        },
        props: {
            form: n$.form,
            _post_click_activation_steps: {
                value: function(A) {
                    if (this.type === "checkbox") this.checked = !this.checked;
                    else if (this.type === "radio") {
                        var B = this.form.getElementsByName(this.name);
                        for (var Q = B.length - 1; Q >= 0; Q--) {
                            var Z = B[Q];
                            Z.checked = Z === this
                        }
                    }
                }
            }
        },
        attributes: {
            name: String,
            disabled: Boolean,
            autofocus: Boolean,
            accept: String,
            alt: String,
            max: String,
            min: String,
            pattern: String,
            placeholder: String,
            step: String,
            dirName: String,
            defaultValue: {
                name: "value"
            },
            multiple: Boolean,
            required: Boolean,
            readOnly: Boolean,
            checked: Boolean,
            value: String,
            src: OD,
            defaultChecked: {
                name: "checked",
                type: Boolean
            },
            size: {
                type: "unsigned long",
                default: 20,
                min: 1,
                setmin: 1
            },
            width: {
                type: "unsigned long",
                min: 0,
                setmin: 0,
                default: 0
            },
            height: {
                type: "unsigned long",
                min: 0,
                setmin: 0,
                default: 0
            },
            minLength: {
                type: "unsigned long",
                min: 0,
                setmin: 0,
                default: -1
            },
            maxLength: {
                type: "unsigned long",
                min: 0,
                setmin: 0,
                default: -1
            },
            autocomplete: String,
            type: {
                type: ["text", "hidden", "search", "tel", "url", "email", "password", "datetime", "date", "month", "week", "time", "datetime-local", "number", "range", "color", "checkbox", "radio", "file", "submit", "image", "reset", "button"],
                missing: "text"
            },
            formTarget: String,
            formNoValidate: Boolean,
            formMethod: {
                type: ["get", "post"],
                invalid: "get",
                missing: ""
            },
            formEnctype: {
                type: ["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"],
                invalid: "application/x-www-form-urlencoded",
                missing: ""
            },
            inputMode: {
                type: ["verbatim", "latin", "latin-name", "latin-prose", "full-width-latin", "kana", "kana-name", "katakana", "numeric", "tel", "email", "url"],
                missing: ""
            },
            align: String,
            useMap: String
        }
    });
    AB({
        tag: "keygen",
        name: "HTMLKeygenElement",
        ctor: function A(B, Q, Z) {
            i$.call(this, B, Q, Z)
        },
        props: n$,
        attributes: {
            name: String,
            disabled: Boolean,
            autofocus: Boolean,
            challenge: String,
            keytype: {
                type: ["rsa"],
                missing: ""
            }
        }
    });
    AB({
        tag: "li",
        name: "HTMLLIElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            value: {
                type: "long",
                default: 0
            },
            type: String
        }
    });
    AB({
        tag: "label",
        name: "HTMLLabelElement",
        ctor: function A(B, Q, Z) {
            i$.call(this, B, Q, Z)
        },
        props: n$,
        attributes: {
            htmlFor: {
                name: "for",
                type: String
            }
        }
    });
    AB({
        tag: "legend",
        name: "HTMLLegendElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            align: String
        }
    });
    AB({
        tag: "link",
        name: "HTMLLinkElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            href: OD,
            rel: String,
            media: String,
            hreflang: String,
            type: String,
            crossOrigin: Lf1,
            nonce: String,
            integrity: String,
            referrerPolicy: j01,
            imageSizes: String,
            imageSrcset: String,
            charset: String,
            rev: String,
            target: String
        }
    });
    AB({
        tag: "map",
        name: "HTMLMapElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            name: String
        }
    });
    AB({
        tag: "menu",
        name: "HTMLMenuElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            type: {
                type: ["context", "popup", "toolbar"],
                missing: "toolbar"
            },
            label: String,
            compact: Boolean
        }
    });
    AB({
        tag: "meta",
        name: "HTMLMetaElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            name: String,
            content: String,
            httpEquiv: {
                name: "http-equiv",
                type: String
            },
            scheme: String
        }
    });
    AB({
        tag: "meter",
        name: "HTMLMeterElement",
        ctor: function A(B, Q, Z) {
            i$.call(this, B, Q, Z)
        },
        props: n$
    });
    AB({
        tags: ["ins", "del"],
        name: "HTMLModElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            cite: OD,
            dateTime: String
        }
    });
    AB({
        tag: "ol",
        name: "HTMLOListElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        props: {
            _numitems: {
                get: function() {
                    var A = 0;
                    return this.childNodes.forEach(function(B) {
                        if (B.nodeType === RM0.ELEMENT_NODE && B.tagName === "LI") A++
                    }), A
                }
            }
        },
        attributes: {
            type: String,
            reversed: Boolean,
            start: {
                type: "long",
                default: function() {
                    if (this.reversed) return this._numitems;
                    else return 1
                }
            },
            compact: Boolean
        }
    });
    AB({
        tag: "object",
        name: "HTMLObjectElement",
        ctor: function A(B, Q, Z) {
            i$.call(this, B, Q, Z)
        },
        props: n$,
        attributes: {
            data: OD,
            type: String,
            name: String,
            useMap: String,
            typeMustMatch: Boolean,
            width: String,
            height: String,
            align: String,
            archive: String,
            code: String,
            declare: Boolean,
            hspace: {
                type: "unsigned long",
                default: 0
            },
            standby: String,
            vspace: {
                type: "unsigned long",
                default: 0
            },
            codeBase: OD,
            codeType: String,
            border: {
                type: String,
                treatNullAsEmptyString: !0
            }
        }
    });
    AB({
        tag: "optgroup",
        name: "HTMLOptGroupElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            disabled: Boolean,
            label: String
        }
    });
    AB({
        tag: "option",
        name: "HTMLOptionElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        props: {
            form: {
                get: function() {
                    var A = this.parentNode;
                    while (A && A.nodeType === RM0.ELEMENT_NODE) {
                        if (A.localName === "select") return A.form;
                        A = A.parentNode
                    }
                }
            },
            value: {
                get: function() {
                    return this._getattr("value") || this.text
                },
                set: function(A) {
                    this._setattr("value", A)
                }
            },
            text: {
                get: function() {
                    return this.textContent.replace(/[ \t\n\f\r]+/g, " ").trim()
                },
                set: function(A) {
                    this.textContent = A
                }
            }
        },
        attributes: {
            disabled: Boolean,
            defaultSelected: {
                name: "selected",
                type: Boolean
            },
            label: String
        }
    });
    AB({
        tag: "output",
        name: "HTMLOutputElement",
        ctor: function A(B, Q, Z) {
            i$.call(this, B, Q, Z)
        },
        props: n$,
        attributes: {
            name: String
        }
    });
    AB({
        tag: "p",
        name: "HTMLParagraphElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            align: String
        }
    });
    AB({
        tag: "param",
        name: "HTMLParamElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            name: String,
            value: String,
            type: String,
            valueType: String
        }
    });
    AB({
        tags: ["pre", "listing", "xmp"],
        name: "HTMLPreElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            width: {
                type: "long",
                default: 0
            }
        }
    });
    AB({
        tag: "progress",
        name: "HTMLProgressElement",
        ctor: function A(B, Q, Z) {
            i$.call(this, B, Q, Z)
        },
        props: n$,
        attributes: {
            max: {
                type: Number,
                float: !0,
                default: 1,
                min: 0
            }
        }
    });
    AB({
        tags: ["q", "blockquote"],
        name: "HTMLQuoteElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            cite: OD
        }
    });
    AB({
        tag: "script",
        name: "HTMLScriptElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        props: {
            text: {
                get: function() {
                    var A = "";
                    for (var B = 0, Q = this.childNodes.length; B < Q; B++) {
                        var Z = this.childNodes[B];
                        if (Z.nodeType === RM0.TEXT_NODE) A += Z._data
                    }
                    return A
                },
                set: function(A) {
                    if (this.removeChildren(), A !== null && A !== "") this.appendChild(this.ownerDocument.createTextNode(A))
                }
            }
        },
        attributes: {
            src: OD,
            type: String,
            charset: String,
            referrerPolicy: j01,
            defer: Boolean,
            async: Boolean,
            nomodule: Boolean,
            crossOrigin: Lf1,
            nonce: String,
            integrity: String
        }
    });
    AB({
        tag: "select",
        name: "HTMLSelectElement",
        ctor: function A(B, Q, Z) {
            i$.call(this, B, Q, Z)
        },
        props: {
            form: n$.form,
            options: {
                get: function() {
                    return this.getElementsByTagName("option")
                }
            }
        },
        attributes: {
            autocomplete: String,
            name: String,
            disabled: Boolean,
            autofocus: Boolean,
            multiple: Boolean,
            required: Boolean,
            size: {
                type: "unsigned long",
                default: 0
            }
        }
    });
    AB({
        tag: "span",
        name: "HTMLSpanElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        }
    });
    AB({
        tag: "style",
        name: "HTMLStyleElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            media: String,
            type: String,
            scoped: Boolean
        }
    });
    AB({
        tag: "caption",
        name: "HTMLTableCaptionElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            align: String
        }
    });
    AB({
        name: "HTMLTableCellElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            colSpan: {
                type: "unsigned long",
                default: 1
            },
            rowSpan: {
                type: "unsigned long",
                default: 1
            },
            scope: {
                type: ["row", "col", "rowgroup", "colgroup"],
                missing: ""
            },
            abbr: String,
            align: String,
            axis: String,
            height: String,
            width: String,
            ch: {
                name: "char",
                type: String
            },
            chOff: {
                name: "charoff",
                type: String
            },
            noWrap: Boolean,
            vAlign: String,
            bgColor: {
                type: String,
                treatNullAsEmptyString: !0
            }
        }
    });
    AB({
        tags: ["col", "colgroup"],
        name: "HTMLTableColElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            span: {
                type: "limited unsigned long with fallback",
                default: 1,
                min: 1
            },
            align: String,
            ch: {
                name: "char",
                type: String
            },
            chOff: {
                name: "charoff",
                type: String
            },
            vAlign: String,
            width: String
        }
    });
    AB({
        tag: "table",
        name: "HTMLTableElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        props: {
            rows: {
                get: function() {
                    return this.getElementsByTagName("tr")
                }
            }
        },
        attributes: {
            align: String,
            border: String,
            frame: String,
            rules: String,
            summary: String,
            width: String,
            bgColor: {
                type: String,
                treatNullAsEmptyString: !0
            },
            cellPadding: {
                type: String,
                treatNullAsEmptyString: !0
            },
            cellSpacing: {
                type: String,
                treatNullAsEmptyString: !0
            }
        }
    });
    AB({
        tag: "template",
        name: "HTMLTemplateElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z), this._contentFragment = B._templateDoc.createDocumentFragment()
        },
        props: {
            content: {
                get: function() {
                    return this._contentFragment
                }
            },
            serialize: {
                value: function() {
                    return this.content.serialize()
                }
            }
        }
    });
    AB({
        tag: "tr",
        name: "HTMLTableRowElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        props: {
            cells: {
                get: function() {
                    return this.querySelectorAll("td,th")
                }
            }
        },
        attributes: {
            align: String,
            ch: {
                name: "char",
                type: String
            },
            chOff: {
                name: "charoff",
                type: String
            },
            vAlign: String,
            bgColor: {
                type: String,
                treatNullAsEmptyString: !0
            }
        }
    });
    AB({
        tags: ["thead", "tfoot", "tbody"],
        name: "HTMLTableSectionElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        props: {
            rows: {
                get: function() {
                    return this.getElementsByTagName("tr")
                }
            }
        },
        attributes: {
            align: String,
            ch: {
                name: "char",
                type: String
            },
            chOff: {
                name: "charoff",
                type: String
            },
            vAlign: String
        }
    });
    AB({
        tag: "textarea",
        name: "HTMLTextAreaElement",
        ctor: function A(B, Q, Z) {
            i$.call(this, B, Q, Z)
        },
        props: {
            form: n$.form,
            type: {
                get: function() {
                    return "textarea"
                }
            },
            defaultValue: {
                get: function() {
                    return this.textContent
                },
                set: function(A) {
                    this.textContent = A
                }
            },
            value: {
                get: function() {
                    return this.defaultValue
                },
                set: function(A) {
                    this.defaultValue = A
                }
            },
            textLength: {
                get: function() {
                    return this.value.length
                }
            }
        },
        attributes: {
            autocomplete: String,
            name: String,
            disabled: Boolean,
            autofocus: Boolean,
            placeholder: String,
            wrap: String,
            dirName: String,
            required: Boolean,
            readOnly: Boolean,
            rows: {
                type: "limited unsigned long with fallback",
                default: 2
            },
            cols: {
                type: "limited unsigned long with fallback",
                default: 20
            },
            maxLength: {
                type: "unsigned long",
                min: 0,
                setmin: 0,
                default: -1
            },
            minLength: {
                type: "unsigned long",
                min: 0,
                setmin: 0,
                default: -1
            },
            inputMode: {
                type: ["verbatim", "latin", "latin-name", "latin-prose", "full-width-latin", "kana", "kana-name", "katakana", "numeric", "tel", "email", "url"],
                missing: ""
            }
        }
    });
    AB({
        tag: "time",
        name: "HTMLTimeElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            dateTime: String,
            pubDate: Boolean
        }
    });
    AB({
        tag: "title",
        name: "HTMLTitleElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        props: {
            text: {
                get: function() {
                    return this.textContent
                }
            }
        }
    });
    AB({
        tag: "ul",
        name: "HTMLUListElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            type: String,
            compact: Boolean
        }
    });
    AB({
        name: "HTMLMediaElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            src: OD,
            crossOrigin: Lf1,
            preload: {
                type: ["metadata", "none", "auto", {
                    value: "",
                    alias: "auto"
                }],
                missing: "auto"
            },
            loop: Boolean,
            autoplay: Boolean,
            mediaGroup: String,
            controls: Boolean,
            defaultMuted: {
                name: "muted",
                type: Boolean
            }
        }
    });
    AB({
        name: "HTMLAudioElement",
        tag: "audio",
        superclass: jS.HTMLMediaElement,
        ctor: function A(B, Q, Z) {
            jS.HTMLMediaElement.call(this, B, Q, Z)
        }
    });
    AB({
        name: "HTMLVideoElement",
        tag: "video",
        superclass: jS.HTMLMediaElement,
        ctor: function A(B, Q, Z) {
            jS.HTMLMediaElement.call(this, B, Q, Z)
        },
        attributes: {
            poster: OD,
            width: {
                type: "unsigned long",
                min: 0,
                default: 0
            },
            height: {
                type: "unsigned long",
                min: 0,
                default: 0
            }
        }
    });
    AB({
        tag: "td",
        name: "HTMLTableDataCellElement",
        superclass: jS.HTMLTableCellElement,
        ctor: function A(B, Q, Z) {
            jS.HTMLTableCellElement.call(this, B, Q, Z)
        }
    });
    AB({
        tag: "th",
        name: "HTMLTableHeaderCellElement",
        superclass: jS.HTMLTableCellElement,
        ctor: function A(B, Q, Z) {
            jS.HTMLTableCellElement.call(this, B, Q, Z)
        }
    });
    AB({
        tag: "frameset",
        name: "HTMLFrameSetElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        }
    });
    AB({
        tag: "frame",
        name: "HTMLFrameElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        }
    });
    AB({
        tag: "canvas",
        name: "HTMLCanvasElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        props: {
            getContext: {
                value: DH.nyi
            },
            probablySupportsContext: {
                value: DH.nyi
            },
            setContext: {
                value: DH.nyi
            },
            transferControlToProxy: {
                value: DH.nyi
            },
            toDataURL: {
                value: DH.nyi
            },
            toBlob: {
                value: DH.nyi
            }
        },
        attributes: {
            width: {
                type: "unsigned long",
                default: 300
            },
            height: {
                type: "unsigned long",
                default: 150
            }
        }
    });
    AB({
        tag: "dialog",
        name: "HTMLDialogElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        props: {
            show: {
                value: DH.nyi
            },
            showModal: {
                value: DH.nyi
            },
            close: {
                value: DH.nyi
            }
        },
        attributes: {
            open: Boolean,
            returnValue: String
        }
    });
    AB({
        tag: "menuitem",
        name: "HTMLMenuItemElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        props: {
            _label: {
                get: function() {
                    var A = this._getattr("label");
                    if (A !== null && A !== "") return A;
                    return A = this.textContent, A.replace(/[ \t\n\f\r]+/g, " ").trim()
                }
            },
            label: {
                get: function() {
                    var A = this._getattr("label");
                    if (A !== null) return A;
                    return this._label
                },
                set: function(A) {
                    this._setattr("label", A)
                }
            }
        },
        attributes: {
            type: {
                type: ["command", "checkbox", "radio"],
                missing: "command"
            },
            icon: OD,
            disabled: Boolean,
            checked: Boolean,
            radiogroup: String,
            default: Boolean
        }
    });
    AB({
        tag: "source",
        name: "HTMLSourceElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            srcset: String,
            sizes: String,
            media: String,
            src: OD,
            type: String,
            width: String,
            height: String
        }
    });
    AB({
        tag: "track",
        name: "HTMLTrackElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            src: OD,
            srclang: String,
            label: String,
            default: Boolean,
            kind: {
                type: ["subtitles", "captions", "descriptions", "chapters", "metadata"],
                missing: "subtitles",
                invalid: "metadata"
            }
        },
        props: {
            NONE: {
                get: function() {
                    return 0
                }
            },
            LOADING: {
                get: function() {
                    return 1
                }
            },
            LOADED: {
                get: function() {
                    return 2
                }
            },
            ERROR: {
                get: function() {
                    return 3
                }
            },
            readyState: {
                get: DH.nyi
            },
            track: {
                get: DH.nyi
            }
        }
    });
    AB({
        tag: "font",
        name: "HTMLFontElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            color: {
                type: String,
                treatNullAsEmptyString: !0
            },
            face: {
                type: String
            },
            size: {
                type: String
            }
        }
    });
    AB({
        tag: "dir",
        name: "HTMLDirectoryElement",
        ctor: function A(B, Q, Z) {
            T9.call(this, B, Q, Z)
        },
        attributes: {
            compact: Boolean
        }
    });
    AB({
        tags: ["abbr", "address", "article", "aside", "b", "bdi", "bdo", "cite", "content", "code", "dd", "dfn", "dt", "em", "figcaption", "figure", "footer", "header", "hgroup", "i", "kbd", "main", "mark", "nav", "noscript", "rb", "rp", "rt", "rtc", "ruby", "s", "samp", "section", "small", "strong", "sub", "summary", "sup", "u", "var", "wbr", "acronym", "basefont", "big", "center", "nobr", "noembed", "noframes", "plaintext", "strike", "tt"]
    })
});