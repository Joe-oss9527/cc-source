var vg0 = E((xg0) => {
    var {
        _optionalChain: oj
    } = EA();
    Object.defineProperty(xg0, "__esModule", {
        value: !0
    });
    var o21 = EA(),
        _g0 = GV(),
        kX9 = rj(),
        _X9 = ["aggregate", "bulkWrite", "countDocuments", "createIndex", "createIndexes", "deleteMany", "deleteOne", "distinct", "drop", "dropIndex", "dropIndexes", "estimatedDocumentCount", "find", "findOne", "findOneAndDelete", "findOneAndReplace", "findOneAndUpdate", "indexes", "indexExists", "indexInformation", "initializeOrderedBulkOp", "insertMany", "insertOne", "isCapped", "mapReduce", "options", "parallelCollectionScan", "rename", "replaceOne", "stats", "updateMany", "updateOne"],
        xX9 = {
            bulkWrite: ["operations"],
            countDocuments: ["query"],
            createIndex: ["fieldOrSpec"],
            createIndexes: ["indexSpecs"],
            deleteMany: ["filter"],
            deleteOne: ["filter"],
            distinct: ["key", "query"],
            dropIndex: ["indexName"],
            find: ["query"],
            findOne: ["query"],
            findOneAndDelete: ["filter"],
            findOneAndReplace: ["filter", "replacement"],
            findOneAndUpdate: ["filter", "update"],
            indexExists: ["indexes"],
            insertMany: ["docs"],
            insertOne: ["doc"],
            mapReduce: ["map", "reduce"],
            rename: ["newName"],
            replaceOne: ["filter", "doc"],
            updateMany: ["filter", "update"],
            updateOne: ["filter", "update"]
        };

    function vX9(A) {
        return A && typeof A === "object" && A.once && typeof A.once === "function"
    }
    class GX1 {
        static __initStatic() {
            this.id = "Mongo"
        }
        constructor(A = {}) {
            this.name = GX1.id, this._operations = Array.isArray(A.operations) ? A.operations : _X9, this._describeOperations = "describeOperations" in A ? A.describeOperations : !0, this._useMongoose = !!A.useMongoose
        }
        loadDependency() {
            let A = this._useMongoose ? "mongoose" : "mongodb";
            return this._module = this._module || o21.loadModule(A)
        }
        setupOnce(A, B) {
            if (kX9.shouldDisableAutoInstrumentation(B)) {
                _g0.DEBUG_BUILD && o21.logger.log("Mongo Integration is skipped because of instrumenter configuration.");
                return
            }
            let Q = this.loadDependency();
            if (!Q) {
                let Z = this._useMongoose ? "mongoose" : "mongodb";
                _g0.DEBUG_BUILD && o21.logger.error(`Mongo Integration was unable to require \`${Z}\` package.`);
                return
            }
            this._instrumentOperations(Q.Collection, this._operations, B)
        }
        _instrumentOperations(A, B, Q) {
            B.forEach((Z) => this._patchOperation(A, Z, Q))
        }
        _patchOperation(A, B, Q) {
            if (!(B in A.prototype)) return;
            let Z = this._getSpanContextFromOperationArguments.bind(this);
            o21.fill(A.prototype, B, function(D) {
                return function(...G) {
                    let F = G[G.length - 1],
                        I = Q(),
                        Y = I.getScope(),
                        W = I.getClient(),
                        J = Y.getSpan(),
                        X = oj([W, "optionalAccess", (K) => K.getOptions, "call", (K) => K(), "access", (K) => K.sendDefaultPii]);
                    if (typeof F !== "function" || B === "mapReduce" && G.length === 2) {
                        let K = oj([J, "optionalAccess", (H) => H.startChild, "call", (H) => H(Z(this, B, G, X))]),
                            C = D.call(this, ...G);
                        if (o21.isThenable(C)) return C.then((H) => {
                            return oj([K, "optionalAccess", (z) => z.end, "call", (z) => z()]), H
                        });
                        else if (vX9(C)) {
                            let H = C;
                            try {
                                H.once("close", () => {
                                    oj([K, "optionalAccess", (z) => z.end, "call", (z) => z()])
                                })
                            } catch (z) {
                                oj([K, "optionalAccess", ($) => $.end, "call", ($) => $()])
                            }
                            return H
                        } else return oj([K, "optionalAccess", (H) => H.end, "call", (H) => H()]), C
                    }
                    let V = oj([J, "optionalAccess", (K) => K.startChild, "call", (K) => K(Z(this, B, G.slice(0, -1)))]);
                    return D.call(this, ...G.slice(0, -1), function(K, C) {
                        oj([V, "optionalAccess", (H) => H.end, "call", (H) => H()]), F(K, C)
                    })
                }
            })
        }
        _getSpanContextFromOperationArguments(A, B, Q, Z = !1) {
            let D = {
                    "db.system": "mongodb",
                    "db.name": A.dbName,
                    "db.operation": B,
                    "db.mongodb.collection": A.collectionName
                },
                G = {
                    op: "db",
                    origin: "auto.db.mongo",
                    description: B,
                    data: D
                },
                F = xX9[B],
                I = Array.isArray(this._describeOperations) ? this._describeOperations.includes(B) : this._describeOperations;
            if (!F || !I || !Z) return G;
            try {
                if (B === "mapReduce") {
                    let [Y, W] = Q;
                    D[F[0]] = typeof Y === "string" ? Y : Y.name || "<anonymous>", D[F[1]] = typeof W === "string" ? W : W.name || "<anonymous>"
                } else
                    for (let Y = 0; Y < F.length; Y++) D[`db.mongodb.${F[Y]}`] = JSON.stringify(Q[Y])
            } catch (Y) {}
            return G
        }
    }
    GX1.__initStatic();
    xg0.Mongo = GX1
});