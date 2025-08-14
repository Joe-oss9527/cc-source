var Pq0 = E((Q58) => {
    var {
        DOCUMENT_MODE: A58
    } = Pv();
    Q58.createDocument = function() {
        return {
            nodeName: "#document",
            mode: A58.NO_QUIRKS,
            childNodes: []
        }
    };
    Q58.createDocumentFragment = function() {
        return {
            nodeName: "#document-fragment",
            childNodes: []
        }
    };
    Q58.createElement = function(A, B, Q) {
        return {
            nodeName: A,
            tagName: A,
            attrs: Q,
            namespaceURI: B,
            childNodes: [],
            parentNode: null
        }
    };
    Q58.createCommentNode = function(A) {
        return {
            nodeName: "#comment",
            data: A,
            parentNode: null
        }
    };
    var pRB = function(A) {
            return {
                nodeName: "#text",
                value: A,
                parentNode: null
            }
        },
        iRB = Q58.appendChild = function(A, B) {
            A.childNodes.push(B), B.parentNode = A
        },
        B58 = Q58.insertBefore = function(A, B, Q) {
            let Z = A.childNodes.indexOf(Q);
            A.childNodes.splice(Z, 0, B), B.parentNode = A
        };
    Q58.setTemplateContent = function(A, B) {
        A.content = B
    };
    Q58.getTemplateContent = function(A) {
        return A.content
    };
    Q58.setDocumentType = function(A, B, Q, Z) {
        let D = null;
        for (let G = 0; G < A.childNodes.length; G++)
            if (A.childNodes[G].nodeName === "#documentType") {
                D = A.childNodes[G];
                break
            } if (D) D.name = B, D.publicId = Q, D.systemId = Z;
        else iRB(A, {
            nodeName: "#documentType",
            name: B,
            publicId: Q,
            systemId: Z
        })
    };
    Q58.setDocumentMode = function(A, B) {
        A.mode = B
    };
    Q58.getDocumentMode = function(A) {
        return A.mode
    };
    Q58.detachNode = function(A) {
        if (A.parentNode) {
            let B = A.parentNode.childNodes.indexOf(A);
            A.parentNode.childNodes.splice(B, 1), A.parentNode = null
        }
    };
    Q58.insertText = function(A, B) {
        if (A.childNodes.length) {
            let Q = A.childNodes[A.childNodes.length - 1];
            if (Q.nodeName === "#text") {
                Q.value += B;
                return
            }
        }
        iRB(A, pRB(B))
    };
    Q58.insertTextBefore = function(A, B, Q) {
        let Z = A.childNodes[A.childNodes.indexOf(Q) - 1];
        if (Z && Z.nodeName === "#text") Z.value += B;
        else B58(A, pRB(B), Q)
    };
    Q58.adoptAttributes = function(A, B) {
        let Q = [];
        for (let Z = 0; Z < A.attrs.length; Z++) Q.push(A.attrs[Z].name);
        for (let Z = 0; Z < B.length; Z++)
            if (Q.indexOf(B[Z].name) === -1) A.attrs.push(B[Z])
    };
    Q58.getFirstChild = function(A) {
        return A.childNodes[0]
    };
    Q58.getChildNodes = function(A) {
        return A.childNodes
    };
    Q58.getParentNode = function(A) {
        return A.parentNode
    };
    Q58.getAttrList = function(A) {
        return A.attrs
    };
    Q58.getTagName = function(A) {
        return A.tagName
    };
    Q58.getNamespaceURI = function(A) {
        return A.namespaceURI
    };
    Q58.getTextNodeContent = function(A) {
        return A.value
    };
    Q58.getCommentNodeContent = function(A) {
        return A.data
    };
    Q58.getDocumentTypeNodeName = function(A) {
        return A.name
    };
    Q58.getDocumentTypeNodePublicId = function(A) {
        return A.publicId
    };
    Q58.getDocumentTypeNodeSystemId = function(A) {
        return A.systemId
    };
    Q58.isTextNode = function(A) {
        return A.nodeName === "#text"
    };
    Q58.isCommentNode = function(A) {
        return A.nodeName === "#comment"
    };
    Q58.isDocumentTypeNode = function(A) {
        return A.nodeName === "#documentType"
    };
    Q58.isElementNode = function(A) {
        return !!A.tagName
    };
    Q58.setNodeSourceCodeLocation = function(A, B) {
        A.sourceCodeLocation = B
    };
    Q58.getNodeSourceCodeLocation = function(A) {
        return A.sourceCodeLocation
    }
});