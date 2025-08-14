var yOB = E((VZ8) => {
    var WZ8 = TOB(),
        {
            DOCUMENT_MODE: JZ8
        } = hq0(),
        POB = {
            element: 1,
            text: 3,
            cdata: 4,
            comment: 8
        },
        SOB = {
            tagName: "name",
            childNodes: "children",
            parentNode: "parent",
            previousSibling: "prev",
            nextSibling: "next",
            nodeValue: "data"
        };
    class yv {
        constructor(A) {
            for (let B of Object.keys(A)) this[B] = A[B]
        }
        get firstChild() {
            let A = this.children;
            return A && A[0] || null
        }
        get lastChild() {
            let A = this.children;
            return A && A[A.length - 1] || null
        }
        get nodeType() {
            return POB[this.type] || POB.element
        }
    }
    Object.keys(SOB).forEach((A) => {
        let B = SOB[A];
        Object.defineProperty(yv.prototype, A, {
            get: function() {
                return this[B] || null
            },
            set: function(Q) {
                return this[B] = Q, Q
            }
        })
    });
    VZ8.createDocument = function() {
        return new yv({
            type: "root",
            name: "root",
            parent: null,
            prev: null,
            next: null,
            children: [],
            "x-mode": JZ8.NO_QUIRKS
        })
    };
    VZ8.createDocumentFragment = function() {
        return new yv({
            type: "root",
            name: "root",
            parent: null,
            prev: null,
            next: null,
            children: []
        })
    };
    VZ8.createElement = function(A, B, Q) {
        let Z = Object.create(null),
            D = Object.create(null),
            G = Object.create(null);
        for (let F = 0; F < Q.length; F++) {
            let I = Q[F].name;
            Z[I] = Q[F].value, D[I] = Q[F].namespace, G[I] = Q[F].prefix
        }
        return new yv({
            type: A === "script" || A === "style" ? A : "tag",
            name: A,
            namespace: B,
            attribs: Z,
            "x-attribsNamespace": D,
            "x-attribsPrefix": G,
            children: [],
            parent: null,
            prev: null,
            next: null
        })
    };
    VZ8.createCommentNode = function(A) {
        return new yv({
            type: "comment",
            data: A,
            parent: null,
            prev: null,
            next: null
        })
    };
    var jOB = function(A) {
            return new yv({
                type: "text",
                data: A,
                parent: null,
                prev: null,
                next: null
            })
        },
        gq0 = VZ8.appendChild = function(A, B) {
            let Q = A.children[A.children.length - 1];
            if (Q) Q.next = B, B.prev = Q;
            A.children.push(B), B.parent = A
        },
        XZ8 = VZ8.insertBefore = function(A, B, Q) {
            let Z = A.children.indexOf(Q),
                D = Q.prev;
            if (D) D.next = B, B.prev = D;
            Q.prev = B, B.next = Q, A.children.splice(Z, 0, B), B.parent = A
        };
    VZ8.setTemplateContent = function(A, B) {
        gq0(A, B)
    };
    VZ8.getTemplateContent = function(A) {
        return A.children[0]
    };
    VZ8.setDocumentType = function(A, B, Q, Z) {
        let D = WZ8.serializeContent(B, Q, Z),
            G = null;
        for (let F = 0; F < A.children.length; F++)
            if (A.children[F].type === "directive" && A.children[F].name === "!doctype") {
                G = A.children[F];
                break
            } if (G) G.data = D, G["x-name"] = B, G["x-publicId"] = Q, G["x-systemId"] = Z;
        else gq0(A, new yv({
            type: "directive",
            name: "!doctype",
            data: D,
            "x-name": B,
            "x-publicId": Q,
            "x-systemId": Z
        }))
    };
    VZ8.setDocumentMode = function(A, B) {
        A["x-mode"] = B
    };
    VZ8.getDocumentMode = function(A) {
        return A["x-mode"]
    };
    VZ8.detachNode = function(A) {
        if (A.parent) {
            let B = A.parent.children.indexOf(A),
                Q = A.prev,
                Z = A.next;
            if (A.prev = null, A.next = null, Q) Q.next = Z;
            if (Z) Z.prev = Q;
            A.parent.children.splice(B, 1), A.parent = null
        }
    };
    VZ8.insertText = function(A, B) {
        let Q = A.children[A.children.length - 1];
        if (Q && Q.type === "text") Q.data += B;
        else gq0(A, jOB(B))
    };
    VZ8.insertTextBefore = function(A, B, Q) {
        let Z = A.children[A.children.indexOf(Q) - 1];
        if (Z && Z.type === "text") Z.data += B;
        else XZ8(A, jOB(B), Q)
    };
    VZ8.adoptAttributes = function(A, B) {
        for (let Q = 0; Q < B.length; Q++) {
            let Z = B[Q].name;
            if (typeof A.attribs[Z] === "undefined") A.attribs[Z] = B[Q].value, A["x-attribsNamespace"][Z] = B[Q].namespace, A["x-attribsPrefix"][Z] = B[Q].prefix
        }
    };
    VZ8.getFirstChild = function(A) {
        return A.children[0]
    };
    VZ8.getChildNodes = function(A) {
        return A.children
    };
    VZ8.getParentNode = function(A) {
        return A.parent
    };
    VZ8.getAttrList = function(A) {
        let B = [];
        for (let Q in A.attribs) B.push({
            name: Q,
            value: A.attribs[Q],
            namespace: A["x-attribsNamespace"][Q],
            prefix: A["x-attribsPrefix"][Q]
        });
        return B
    };
    VZ8.getTagName = function(A) {
        return A.name
    };
    VZ8.getNamespaceURI = function(A) {
        return A.namespace
    };
    VZ8.getTextNodeContent = function(A) {
        return A.data
    };
    VZ8.getCommentNodeContent = function(A) {
        return A.data
    };
    VZ8.getDocumentTypeNodeName = function(A) {
        return A["x-name"]
    };
    VZ8.getDocumentTypeNodePublicId = function(A) {
        return A["x-publicId"]
    };
    VZ8.getDocumentTypeNodeSystemId = function(A) {
        return A["x-systemId"]
    };
    VZ8.isTextNode = function(A) {
        return A.type === "text"
    };
    VZ8.isCommentNode = function(A) {
        return A.type === "comment"
    };
    VZ8.isDocumentTypeNode = function(A) {
        return A.type === "directive" && A.name === "!doctype"
    };
    VZ8.isElementNode = function(A) {
        return !!A.attribs
    };
    VZ8.setNodeSourceCodeLocation = function(A, B) {
        A.sourceCodeLocation = B
    };
    VZ8.getNodeSourceCodeLocation = function(A) {
        return A.sourceCodeLocation
    };
    VZ8.updateNodeSourceCodeLocation = function(A, B) {
        A.sourceCodeLocation = Object.assign(A.sourceCodeLocation, B)
    }
});