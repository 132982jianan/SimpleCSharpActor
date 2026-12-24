/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
import * as $protobuf from "protobufjs/minimal";

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

export const proto = $root.proto = (() => {

    /**
     * Namespace proto.
     * @exports proto
     * @namespace
     */
    const proto = {};

    proto.ChatSendReq = (function() {

        /**
         * Properties of a ChatSendReq.
         * @memberof proto
         * @interface IChatSendReq
         * @property {proto.ChatChannel|null} [channel] ChatSendReq channel
         * @property {string|null} [content] ChatSendReq content
         */

        /**
         * Constructs a new ChatSendReq.
         * @memberof proto
         * @classdesc Represents a ChatSendReq.
         * @implements IChatSendReq
         * @constructor
         * @param {proto.IChatSendReq=} [properties] Properties to set
         */
        function ChatSendReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChatSendReq channel.
         * @member {proto.ChatChannel} channel
         * @memberof proto.ChatSendReq
         * @instance
         */
        ChatSendReq.prototype.channel = 0;

        /**
         * ChatSendReq content.
         * @member {string} content
         * @memberof proto.ChatSendReq
         * @instance
         */
        ChatSendReq.prototype.content = "";

        /**
         * Creates a new ChatSendReq instance using the specified properties.
         * @function create
         * @memberof proto.ChatSendReq
         * @static
         * @param {proto.IChatSendReq=} [properties] Properties to set
         * @returns {proto.ChatSendReq} ChatSendReq instance
         */
        ChatSendReq.create = function create(properties) {
            return new ChatSendReq(properties);
        };

        /**
         * Encodes the specified ChatSendReq message. Does not implicitly {@link proto.ChatSendReq.verify|verify} messages.
         * @function encode
         * @memberof proto.ChatSendReq
         * @static
         * @param {proto.IChatSendReq} message ChatSendReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatSendReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.channel);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.content);
            return writer;
        };

        /**
         * Encodes the specified ChatSendReq message, length delimited. Does not implicitly {@link proto.ChatSendReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ChatSendReq
         * @static
         * @param {proto.IChatSendReq} message ChatSendReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatSendReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ChatSendReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ChatSendReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ChatSendReq} ChatSendReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatSendReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ChatSendReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.channel = reader.int32();
                        break;
                    }
                case 2: {
                        message.content = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ChatSendReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ChatSendReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ChatSendReq} ChatSendReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatSendReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChatSendReq message.
         * @function verify
         * @memberof proto.ChatSendReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChatSendReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                switch (message.channel) {
                default:
                    return "channel: enum value expected";
                case 0:
                case 2:
                    break;
                }
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            return null;
        };

        /**
         * Creates a ChatSendReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ChatSendReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ChatSendReq} ChatSendReq
         */
        ChatSendReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ChatSendReq)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ChatSendReq: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ChatSendReq();
            switch (object.channel) {
            default:
                if (typeof object.channel === "number") {
                    message.channel = object.channel;
                    break;
                }
                break;
            case "ChatUnknown":
            case 0:
                message.channel = 0;
                break;
            case "ChatRoom":
            case 2:
                message.channel = 2;
                break;
            }
            if (object.content != null)
                message.content = String(object.content);
            return message;
        };

        /**
         * Creates a plain object from a ChatSendReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ChatSendReq
         * @static
         * @param {proto.ChatSendReq} message ChatSendReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ChatSendReq.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.channel = options.enums === String ? "ChatUnknown" : 0;
                object.content = "";
            }
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                object.channel = options.enums === String ? $root.proto.ChatChannel[message.channel] === undefined ? message.channel : $root.proto.ChatChannel[message.channel] : message.channel;
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                object.content = message.content;
            return object;
        };

        /**
         * Converts this ChatSendReq to JSON.
         * @function toJSON
         * @memberof proto.ChatSendReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ChatSendReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ChatSendReq
         * @function getTypeUrl
         * @memberof proto.ChatSendReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ChatSendReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ChatSendReq";
        };

        return ChatSendReq;
    })();

    proto.ChatSendResp = (function() {

        /**
         * Properties of a ChatSendResp.
         * @memberof proto
         * @interface IChatSendResp
         * @property {proto.ErrorCode|null} [code] ChatSendResp code
         */

        /**
         * Constructs a new ChatSendResp.
         * @memberof proto
         * @classdesc Represents a ChatSendResp.
         * @implements IChatSendResp
         * @constructor
         * @param {proto.IChatSendResp=} [properties] Properties to set
         */
        function ChatSendResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChatSendResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.ChatSendResp
         * @instance
         */
        ChatSendResp.prototype.code = 0;

        /**
         * Creates a new ChatSendResp instance using the specified properties.
         * @function create
         * @memberof proto.ChatSendResp
         * @static
         * @param {proto.IChatSendResp=} [properties] Properties to set
         * @returns {proto.ChatSendResp} ChatSendResp instance
         */
        ChatSendResp.create = function create(properties) {
            return new ChatSendResp(properties);
        };

        /**
         * Encodes the specified ChatSendResp message. Does not implicitly {@link proto.ChatSendResp.verify|verify} messages.
         * @function encode
         * @memberof proto.ChatSendResp
         * @static
         * @param {proto.IChatSendResp} message ChatSendResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatSendResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            return writer;
        };

        /**
         * Encodes the specified ChatSendResp message, length delimited. Does not implicitly {@link proto.ChatSendResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ChatSendResp
         * @static
         * @param {proto.IChatSendResp} message ChatSendResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatSendResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ChatSendResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ChatSendResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ChatSendResp} ChatSendResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatSendResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ChatSendResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ChatSendResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ChatSendResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ChatSendResp} ChatSendResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatSendResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChatSendResp message.
         * @function verify
         * @memberof proto.ChatSendResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChatSendResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 100:
                case 101:
                case 102:
                case 200:
                case 201:
                case 202:
                case 203:
                case 300:
                case 301:
                case 302:
                case 303:
                case 304:
                case 305:
                case 306:
                case 400:
                case 401:
                case 403:
                case 800:
                case 801:
                case 900:
                    break;
                }
            return null;
        };

        /**
         * Creates a ChatSendResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ChatSendResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ChatSendResp} ChatSendResp
         */
        ChatSendResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ChatSendResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ChatSendResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ChatSendResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrUnknown":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServerBusy":
            case 4:
                message.code = 4;
                break;
            case "LoginAlreadyLogin":
            case 100:
                message.code = 100;
                break;
            case "LoginInvalidAccount":
            case 101:
                message.code = 101;
                break;
            case "LoginSectorNotFound":
            case 102:
                message.code = 102;
                break;
            case "BeanNotEnough":
            case 200:
                message.code = 200;
                break;
            case "MatchAlreadyInQueue":
            case 201:
                message.code = 201;
                break;
            case "MatchNotInQueue":
            case 202:
                message.code = 202;
                break;
            case "MatchAlreadyInRoom":
            case 203:
                message.code = 203;
                break;
            case "GomokuRoomNotFound":
            case 300:
                message.code = 300;
                break;
            case "GomokuNotYourTurn":
            case 301:
                message.code = 301;
                break;
            case "GomokuCellOccupied":
            case 302:
                message.code = 302;
                break;
            case "GomokuOutOfBounds":
            case 303:
                message.code = 303;
                break;
            case "GomokuAlreadyFinished":
            case 304:
                message.code = 304;
                break;
            case "GomokuDrawAlreadyPending":
            case 305:
                message.code = 305;
                break;
            case "GomokuDrawNoPending":
            case 306:
                message.code = 306;
                break;
            case "ChatEmptyContent":
            case 400:
                message.code = 400;
                break;
            case "ChatTooLong":
            case 401:
                message.code = 401;
                break;
            case "ChatNotInRoom":
            case 403:
                message.code = 403;
                break;
            case "ShopDailyLimit":
            case 800:
                message.code = 800;
                break;
            case "ShopOfferChanged":
            case 801:
                message.code = 801;
                break;
            case "GomokuReplayUnavailable":
            case 900:
                message.code = 900;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a ChatSendResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ChatSendResp
         * @static
         * @param {proto.ChatSendResp} message ChatSendResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ChatSendResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.code = options.enums === String ? "ErrOk" : 0;
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            return object;
        };

        /**
         * Converts this ChatSendResp to JSON.
         * @function toJSON
         * @memberof proto.ChatSendResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ChatSendResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ChatSendResp
         * @function getTypeUrl
         * @memberof proto.ChatSendResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ChatSendResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ChatSendResp";
        };

        return ChatSendResp;
    })();

    proto.ChatHistoryReq = (function() {

        /**
         * Properties of a ChatHistoryReq.
         * @memberof proto
         * @interface IChatHistoryReq
         * @property {proto.ChatChannel|null} [channel] ChatHistoryReq channel
         */

        /**
         * Constructs a new ChatHistoryReq.
         * @memberof proto
         * @classdesc Represents a ChatHistoryReq.
         * @implements IChatHistoryReq
         * @constructor
         * @param {proto.IChatHistoryReq=} [properties] Properties to set
         */
        function ChatHistoryReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChatHistoryReq channel.
         * @member {proto.ChatChannel} channel
         * @memberof proto.ChatHistoryReq
         * @instance
         */
        ChatHistoryReq.prototype.channel = 0;

        /**
         * Creates a new ChatHistoryReq instance using the specified properties.
         * @function create
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {proto.IChatHistoryReq=} [properties] Properties to set
         * @returns {proto.ChatHistoryReq} ChatHistoryReq instance
         */
        ChatHistoryReq.create = function create(properties) {
            return new ChatHistoryReq(properties);
        };

        /**
         * Encodes the specified ChatHistoryReq message. Does not implicitly {@link proto.ChatHistoryReq.verify|verify} messages.
         * @function encode
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {proto.IChatHistoryReq} message ChatHistoryReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatHistoryReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.channel);
            return writer;
        };

        /**
         * Encodes the specified ChatHistoryReq message, length delimited. Does not implicitly {@link proto.ChatHistoryReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {proto.IChatHistoryReq} message ChatHistoryReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatHistoryReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ChatHistoryReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ChatHistoryReq} ChatHistoryReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatHistoryReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ChatHistoryReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.channel = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ChatHistoryReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ChatHistoryReq} ChatHistoryReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatHistoryReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChatHistoryReq message.
         * @function verify
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChatHistoryReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                switch (message.channel) {
                default:
                    return "channel: enum value expected";
                case 0:
                case 2:
                    break;
                }
            return null;
        };

        /**
         * Creates a ChatHistoryReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ChatHistoryReq} ChatHistoryReq
         */
        ChatHistoryReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ChatHistoryReq)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ChatHistoryReq: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ChatHistoryReq();
            switch (object.channel) {
            default:
                if (typeof object.channel === "number") {
                    message.channel = object.channel;
                    break;
                }
                break;
            case "ChatUnknown":
            case 0:
                message.channel = 0;
                break;
            case "ChatRoom":
            case 2:
                message.channel = 2;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a ChatHistoryReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {proto.ChatHistoryReq} message ChatHistoryReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ChatHistoryReq.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.channel = options.enums === String ? "ChatUnknown" : 0;
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                object.channel = options.enums === String ? $root.proto.ChatChannel[message.channel] === undefined ? message.channel : $root.proto.ChatChannel[message.channel] : message.channel;
            return object;
        };

        /**
         * Converts this ChatHistoryReq to JSON.
         * @function toJSON
         * @memberof proto.ChatHistoryReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ChatHistoryReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ChatHistoryReq
         * @function getTypeUrl
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ChatHistoryReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ChatHistoryReq";
        };

        return ChatHistoryReq;
    })();

    proto.ChatHistoryResp = (function() {

        /**
         * Properties of a ChatHistoryResp.
         * @memberof proto
         * @interface IChatHistoryResp
         * @property {proto.ErrorCode|null} [code] ChatHistoryResp code
         * @property {proto.ChatChannel|null} [channel] ChatHistoryResp channel
         * @property {number|Long|null} [targetId] ChatHistoryResp targetId
         * @property {Array.<proto.IChatMessage>|null} [messages] ChatHistoryResp messages
         */

        /**
         * Constructs a new ChatHistoryResp.
         * @memberof proto
         * @classdesc Represents a ChatHistoryResp.
         * @implements IChatHistoryResp
         * @constructor
         * @param {proto.IChatHistoryResp=} [properties] Properties to set
         */
        function ChatHistoryResp(properties) {
            this.messages = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChatHistoryResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.ChatHistoryResp
         * @instance
         */
        ChatHistoryResp.prototype.code = 0;

        /**
         * ChatHistoryResp channel.
         * @member {proto.ChatChannel} channel
         * @memberof proto.ChatHistoryResp
         * @instance
         */
        ChatHistoryResp.prototype.channel = 0;

        /**
         * ChatHistoryResp targetId.
         * @member {number|Long} targetId
         * @memberof proto.ChatHistoryResp
         * @instance
         */
        ChatHistoryResp.prototype.targetId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ChatHistoryResp messages.
         * @member {Array.<proto.IChatMessage>} messages
         * @memberof proto.ChatHistoryResp
         * @instance
         */
        ChatHistoryResp.prototype.messages = $util.emptyArray;

        /**
         * Creates a new ChatHistoryResp instance using the specified properties.
         * @function create
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {proto.IChatHistoryResp=} [properties] Properties to set
         * @returns {proto.ChatHistoryResp} ChatHistoryResp instance
         */
        ChatHistoryResp.create = function create(properties) {
            return new ChatHistoryResp(properties);
        };

        /**
         * Encodes the specified ChatHistoryResp message. Does not implicitly {@link proto.ChatHistoryResp.verify|verify} messages.
         * @function encode
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {proto.IChatHistoryResp} message ChatHistoryResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatHistoryResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.channel);
            if (message.targetId != null && Object.hasOwnProperty.call(message, "targetId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.targetId);
            if (message.messages != null && message.messages.length)
                for (let i = 0; i < message.messages.length; ++i)
                    $root.proto.ChatMessage.encode(message.messages[i], writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ChatHistoryResp message, length delimited. Does not implicitly {@link proto.ChatHistoryResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {proto.IChatHistoryResp} message ChatHistoryResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatHistoryResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ChatHistoryResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ChatHistoryResp} ChatHistoryResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatHistoryResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ChatHistoryResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.channel = reader.int32();
                        break;
                    }
                case 3: {
                        message.targetId = reader.int64();
                        break;
                    }
                case 4: {
                        if (!(message.messages && message.messages.length))
                            message.messages = [];
                        message.messages.push($root.proto.ChatMessage.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ChatHistoryResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ChatHistoryResp} ChatHistoryResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatHistoryResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChatHistoryResp message.
         * @function verify
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChatHistoryResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 100:
                case 101:
                case 102:
                case 200:
                case 201:
                case 202:
                case 203:
                case 300:
                case 301:
                case 302:
                case 303:
                case 304:
                case 305:
                case 306:
                case 400:
                case 401:
                case 403:
                case 800:
                case 801:
                case 900:
                    break;
                }
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                switch (message.channel) {
                default:
                    return "channel: enum value expected";
                case 0:
                case 2:
                    break;
                }
            if (message.targetId != null && Object.hasOwnProperty.call(message, "targetId"))
                if (!$util.isInteger(message.targetId) && !(message.targetId && $util.isInteger(message.targetId.low) && $util.isInteger(message.targetId.high)))
                    return "targetId: integer|Long expected";
            if (message.messages != null && Object.hasOwnProperty.call(message, "messages")) {
                if (!Array.isArray(message.messages))
                    return "messages: array expected";
                for (let i = 0; i < message.messages.length; ++i) {
                    let error = $root.proto.ChatMessage.verify(message.messages[i], long + 1);
                    if (error)
                        return "messages." + error;
                }
            }
            return null;
        };

        /**
         * Creates a ChatHistoryResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ChatHistoryResp} ChatHistoryResp
         */
        ChatHistoryResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ChatHistoryResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ChatHistoryResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ChatHistoryResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrUnknown":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServerBusy":
            case 4:
                message.code = 4;
                break;
            case "LoginAlreadyLogin":
            case 100:
                message.code = 100;
                break;
            case "LoginInvalidAccount":
            case 101:
                message.code = 101;
                break;
            case "LoginSectorNotFound":
            case 102:
                message.code = 102;
                break;
            case "BeanNotEnough":
            case 200:
                message.code = 200;
                break;
            case "MatchAlreadyInQueue":
            case 201:
                message.code = 201;
                break;
            case "MatchNotInQueue":
            case 202:
                message.code = 202;
                break;
            case "MatchAlreadyInRoom":
            case 203:
                message.code = 203;
                break;
            case "GomokuRoomNotFound":
            case 300:
                message.code = 300;
                break;
            case "GomokuNotYourTurn":
            case 301:
                message.code = 301;
                break;
            case "GomokuCellOccupied":
            case 302:
                message.code = 302;
                break;
            case "GomokuOutOfBounds":
            case 303:
                message.code = 303;
                break;
            case "GomokuAlreadyFinished":
            case 304:
                message.code = 304;
                break;
            case "GomokuDrawAlreadyPending":
            case 305:
                message.code = 305;
                break;
            case "GomokuDrawNoPending":
            case 306:
                message.code = 306;
                break;
            case "ChatEmptyContent":
            case 400:
                message.code = 400;
                break;
            case "ChatTooLong":
            case 401:
                message.code = 401;
                break;
            case "ChatNotInRoom":
            case 403:
                message.code = 403;
                break;
            case "ShopDailyLimit":
            case 800:
                message.code = 800;
                break;
            case "ShopOfferChanged":
            case 801:
                message.code = 801;
                break;
            case "GomokuReplayUnavailable":
            case 900:
                message.code = 900;
                break;
            }
            switch (object.channel) {
            default:
                if (typeof object.channel === "number") {
                    message.channel = object.channel;
                    break;
                }
                break;
            case "ChatUnknown":
            case 0:
                message.channel = 0;
                break;
            case "ChatRoom":
            case 2:
                message.channel = 2;
                break;
            }
            if (object.targetId != null)
                if ($util.Long)
                    message.targetId = $util.Long.fromValue(object.targetId, false);
                else if (typeof object.targetId === "string")
                    message.targetId = parseInt(object.targetId, 10);
                else if (typeof object.targetId === "number")
                    message.targetId = object.targetId;
                else if (typeof object.targetId === "object")
                    message.targetId = new $util.LongBits(object.targetId.low >>> 0, object.targetId.high >>> 0).toNumber();
            if (object.messages) {
                if (!Array.isArray(object.messages))
                    throw TypeError(".proto.ChatHistoryResp.messages: array expected");
                message.messages = [];
                for (let i = 0; i < object.messages.length; ++i) {
                    if (!$util.isObject(object.messages[i]))
                        throw TypeError(".proto.ChatHistoryResp.messages: object expected");
                    message.messages[i] = $root.proto.ChatMessage.fromObject(object.messages[i], long + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a ChatHistoryResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {proto.ChatHistoryResp} message ChatHistoryResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ChatHistoryResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.messages = [];
            if (options.defaults) {
                object.code = options.enums === String ? "ErrOk" : 0;
                object.channel = options.enums === String ? "ChatUnknown" : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.targetId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.targetId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                object.channel = options.enums === String ? $root.proto.ChatChannel[message.channel] === undefined ? message.channel : $root.proto.ChatChannel[message.channel] : message.channel;
            if (message.targetId != null && Object.hasOwnProperty.call(message, "targetId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.targetId = typeof message.targetId === "number" ? BigInt(message.targetId) : $util.Long.fromBits(message.targetId.low >>> 0, message.targetId.high >>> 0, false).toBigInt();
                else if (typeof message.targetId === "number")
                    object.targetId = options.longs === String ? String(message.targetId) : message.targetId;
                else
                    object.targetId = options.longs === String ? $util.Long.prototype.toString.call(message.targetId) : options.longs === Number ? new $util.LongBits(message.targetId.low >>> 0, message.targetId.high >>> 0).toNumber() : message.targetId;
            if (message.messages && message.messages.length) {
                object.messages = [];
                for (let j = 0; j < message.messages.length; ++j)
                    object.messages[j] = $root.proto.ChatMessage.toObject(message.messages[j], options, q + 1);
            }
            return object;
        };

        /**
         * Converts this ChatHistoryResp to JSON.
         * @function toJSON
         * @memberof proto.ChatHistoryResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ChatHistoryResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ChatHistoryResp
         * @function getTypeUrl
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ChatHistoryResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ChatHistoryResp";
        };

        return ChatHistoryResp;
    })();

    proto.ChatMessagePush = (function() {

        /**
         * Properties of a ChatMessagePush.
         * @memberof proto
         * @interface IChatMessagePush
         * @property {proto.IChatMessage|null} [message] ChatMessagePush message
         */

        /**
         * Constructs a new ChatMessagePush.
         * @memberof proto
         * @classdesc Represents a ChatMessagePush.
         * @implements IChatMessagePush
         * @constructor
         * @param {proto.IChatMessagePush=} [properties] Properties to set
         */
        function ChatMessagePush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChatMessagePush message.
         * @member {proto.IChatMessage|null|undefined} message
         * @memberof proto.ChatMessagePush
         * @instance
         */
        ChatMessagePush.prototype.message = null;

        /**
         * Creates a new ChatMessagePush instance using the specified properties.
         * @function create
         * @memberof proto.ChatMessagePush
         * @static
         * @param {proto.IChatMessagePush=} [properties] Properties to set
         * @returns {proto.ChatMessagePush} ChatMessagePush instance
         */
        ChatMessagePush.create = function create(properties) {
            return new ChatMessagePush(properties);
        };

        /**
         * Encodes the specified ChatMessagePush message. Does not implicitly {@link proto.ChatMessagePush.verify|verify} messages.
         * @function encode
         * @memberof proto.ChatMessagePush
         * @static
         * @param {proto.IChatMessagePush} message ChatMessagePush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatMessagePush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                $root.proto.ChatMessage.encode(message.message, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ChatMessagePush message, length delimited. Does not implicitly {@link proto.ChatMessagePush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ChatMessagePush
         * @static
         * @param {proto.IChatMessagePush} message ChatMessagePush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatMessagePush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ChatMessagePush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ChatMessagePush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ChatMessagePush} ChatMessagePush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatMessagePush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ChatMessagePush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.message = $root.proto.ChatMessage.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ChatMessagePush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ChatMessagePush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ChatMessagePush} ChatMessagePush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatMessagePush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChatMessagePush message.
         * @function verify
         * @memberof proto.ChatMessagePush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChatMessagePush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.message != null && Object.hasOwnProperty.call(message, "message")) {
                let error = $root.proto.ChatMessage.verify(message.message, long + 1);
                if (error)
                    return "message." + error;
            }
            return null;
        };

        /**
         * Creates a ChatMessagePush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ChatMessagePush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ChatMessagePush} ChatMessagePush
         */
        ChatMessagePush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ChatMessagePush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ChatMessagePush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ChatMessagePush();
            if (object.message != null) {
                if (!$util.isObject(object.message))
                    throw TypeError(".proto.ChatMessagePush.message: object expected");
                message.message = $root.proto.ChatMessage.fromObject(object.message, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a ChatMessagePush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ChatMessagePush
         * @static
         * @param {proto.ChatMessagePush} message ChatMessagePush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ChatMessagePush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.message = null;
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                object.message = $root.proto.ChatMessage.toObject(message.message, options, q + 1);
            return object;
        };

        /**
         * Converts this ChatMessagePush to JSON.
         * @function toJSON
         * @memberof proto.ChatMessagePush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ChatMessagePush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ChatMessagePush
         * @function getTypeUrl
         * @memberof proto.ChatMessagePush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ChatMessagePush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ChatMessagePush";
        };

        return ChatMessagePush;
    })();

    /**
     * ChatChannel enum.
     * @name proto.ChatChannel
     * @enum {number}
     * @property {number} ChatUnknown=0 ChatUnknown value
     * @property {number} ChatRoom=2 ChatRoom value
     */
    proto.ChatChannel = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "ChatUnknown"] = 0;
        values[valuesById[2] = "ChatRoom"] = 2;
        return values;
    })();

    proto.ChatMessage = (function() {

        /**
         * Properties of a ChatMessage.
         * @memberof proto
         * @interface IChatMessage
         * @property {number|Long|null} [msgUid] ChatMessage msgUid
         * @property {proto.ChatChannel|null} [channel] ChatMessage channel
         * @property {number|Long|null} [senderId] ChatMessage senderId
         * @property {string|null} [senderName] ChatMessage senderName
         * @property {number|Long|null} [targetId] ChatMessage targetId
         * @property {string|null} [content] ChatMessage content
         * @property {number|Long|null} [timestamp] ChatMessage timestamp
         */

        /**
         * Constructs a new ChatMessage.
         * @memberof proto
         * @classdesc Represents a ChatMessage.
         * @implements IChatMessage
         * @constructor
         * @param {proto.IChatMessage=} [properties] Properties to set
         */
        function ChatMessage(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChatMessage msgUid.
         * @member {number|Long} msgUid
         * @memberof proto.ChatMessage
         * @instance
         */
        ChatMessage.prototype.msgUid = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ChatMessage channel.
         * @member {proto.ChatChannel} channel
         * @memberof proto.ChatMessage
         * @instance
         */
        ChatMessage.prototype.channel = 0;

        /**
         * ChatMessage senderId.
         * @member {number|Long} senderId
         * @memberof proto.ChatMessage
         * @instance
         */
        ChatMessage.prototype.senderId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ChatMessage senderName.
         * @member {string} senderName
         * @memberof proto.ChatMessage
         * @instance
         */
        ChatMessage.prototype.senderName = "";

        /**
         * ChatMessage targetId.
         * @member {number|Long} targetId
         * @memberof proto.ChatMessage
         * @instance
         */
        ChatMessage.prototype.targetId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ChatMessage content.
         * @member {string} content
         * @memberof proto.ChatMessage
         * @instance
         */
        ChatMessage.prototype.content = "";

        /**
         * ChatMessage timestamp.
         * @member {number|Long} timestamp
         * @memberof proto.ChatMessage
         * @instance
         */
        ChatMessage.prototype.timestamp = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new ChatMessage instance using the specified properties.
         * @function create
         * @memberof proto.ChatMessage
         * @static
         * @param {proto.IChatMessage=} [properties] Properties to set
         * @returns {proto.ChatMessage} ChatMessage instance
         */
        ChatMessage.create = function create(properties) {
            return new ChatMessage(properties);
        };

        /**
         * Encodes the specified ChatMessage message. Does not implicitly {@link proto.ChatMessage.verify|verify} messages.
         * @function encode
         * @memberof proto.ChatMessage
         * @static
         * @param {proto.IChatMessage} message ChatMessage message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatMessage.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.msgUid != null && Object.hasOwnProperty.call(message, "msgUid"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.msgUid);
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.channel);
            if (message.senderId != null && Object.hasOwnProperty.call(message, "senderId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.senderId);
            if (message.senderName != null && Object.hasOwnProperty.call(message, "senderName"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.senderName);
            if (message.targetId != null && Object.hasOwnProperty.call(message, "targetId"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.targetId);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.content);
            if (message.timestamp != null && Object.hasOwnProperty.call(message, "timestamp"))
                writer.uint32(/* id 7, wireType 0 =*/56).int64(message.timestamp);
            return writer;
        };

        /**
         * Encodes the specified ChatMessage message, length delimited. Does not implicitly {@link proto.ChatMessage.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ChatMessage
         * @static
         * @param {proto.IChatMessage} message ChatMessage message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatMessage.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ChatMessage message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ChatMessage
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ChatMessage} ChatMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatMessage.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ChatMessage();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.msgUid = reader.int64();
                        break;
                    }
                case 2: {
                        message.channel = reader.int32();
                        break;
                    }
                case 3: {
                        message.senderId = reader.int64();
                        break;
                    }
                case 4: {
                        message.senderName = reader.string();
                        break;
                    }
                case 5: {
                        message.targetId = reader.int64();
                        break;
                    }
                case 6: {
                        message.content = reader.string();
                        break;
                    }
                case 7: {
                        message.timestamp = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ChatMessage message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ChatMessage
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ChatMessage} ChatMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatMessage.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChatMessage message.
         * @function verify
         * @memberof proto.ChatMessage
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChatMessage.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.msgUid != null && Object.hasOwnProperty.call(message, "msgUid"))
                if (!$util.isInteger(message.msgUid) && !(message.msgUid && $util.isInteger(message.msgUid.low) && $util.isInteger(message.msgUid.high)))
                    return "msgUid: integer|Long expected";
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                switch (message.channel) {
                default:
                    return "channel: enum value expected";
                case 0:
                case 2:
                    break;
                }
            if (message.senderId != null && Object.hasOwnProperty.call(message, "senderId"))
                if (!$util.isInteger(message.senderId) && !(message.senderId && $util.isInteger(message.senderId.low) && $util.isInteger(message.senderId.high)))
                    return "senderId: integer|Long expected";
            if (message.senderName != null && Object.hasOwnProperty.call(message, "senderName"))
                if (!$util.isString(message.senderName))
                    return "senderName: string expected";
            if (message.targetId != null && Object.hasOwnProperty.call(message, "targetId"))
                if (!$util.isInteger(message.targetId) && !(message.targetId && $util.isInteger(message.targetId.low) && $util.isInteger(message.targetId.high)))
                    return "targetId: integer|Long expected";
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            if (message.timestamp != null && Object.hasOwnProperty.call(message, "timestamp"))
                if (!$util.isInteger(message.timestamp) && !(message.timestamp && $util.isInteger(message.timestamp.low) && $util.isInteger(message.timestamp.high)))
                    return "timestamp: integer|Long expected";
            return null;
        };

        /**
         * Creates a ChatMessage message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ChatMessage
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ChatMessage} ChatMessage
         */
        ChatMessage.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ChatMessage)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ChatMessage: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ChatMessage();
            if (object.msgUid != null)
                if ($util.Long)
                    message.msgUid = $util.Long.fromValue(object.msgUid, false);
                else if (typeof object.msgUid === "string")
                    message.msgUid = parseInt(object.msgUid, 10);
                else if (typeof object.msgUid === "number")
                    message.msgUid = object.msgUid;
                else if (typeof object.msgUid === "object")
                    message.msgUid = new $util.LongBits(object.msgUid.low >>> 0, object.msgUid.high >>> 0).toNumber();
            switch (object.channel) {
            default:
                if (typeof object.channel === "number") {
                    message.channel = object.channel;
                    break;
                }
                break;
            case "ChatUnknown":
            case 0:
                message.channel = 0;
                break;
            case "ChatRoom":
            case 2:
                message.channel = 2;
                break;
            }
            if (object.senderId != null)
                if ($util.Long)
                    message.senderId = $util.Long.fromValue(object.senderId, false);
                else if (typeof object.senderId === "string")
                    message.senderId = parseInt(object.senderId, 10);
                else if (typeof object.senderId === "number")
                    message.senderId = object.senderId;
                else if (typeof object.senderId === "object")
                    message.senderId = new $util.LongBits(object.senderId.low >>> 0, object.senderId.high >>> 0).toNumber();
            if (object.senderName != null)
                message.senderName = String(object.senderName);
            if (object.targetId != null)
                if ($util.Long)
                    message.targetId = $util.Long.fromValue(object.targetId, false);
                else if (typeof object.targetId === "string")
                    message.targetId = parseInt(object.targetId, 10);
                else if (typeof object.targetId === "number")
                    message.targetId = object.targetId;
                else if (typeof object.targetId === "object")
                    message.targetId = new $util.LongBits(object.targetId.low >>> 0, object.targetId.high >>> 0).toNumber();
            if (object.content != null)
                message.content = String(object.content);
            if (object.timestamp != null)
                if ($util.Long)
                    message.timestamp = $util.Long.fromValue(object.timestamp, false);
                else if (typeof object.timestamp === "string")
                    message.timestamp = parseInt(object.timestamp, 10);
                else if (typeof object.timestamp === "number")
                    message.timestamp = object.timestamp;
                else if (typeof object.timestamp === "object")
                    message.timestamp = new $util.LongBits(object.timestamp.low >>> 0, object.timestamp.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a ChatMessage message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ChatMessage
         * @static
         * @param {proto.ChatMessage} message ChatMessage
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ChatMessage.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.msgUid = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.msgUid = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.channel = options.enums === String ? "ChatUnknown" : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.senderId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.senderId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.senderName = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.targetId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.targetId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.content = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.timestamp = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.timestamp = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.msgUid != null && Object.hasOwnProperty.call(message, "msgUid"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.msgUid = typeof message.msgUid === "number" ? BigInt(message.msgUid) : $util.Long.fromBits(message.msgUid.low >>> 0, message.msgUid.high >>> 0, false).toBigInt();
                else if (typeof message.msgUid === "number")
                    object.msgUid = options.longs === String ? String(message.msgUid) : message.msgUid;
                else
                    object.msgUid = options.longs === String ? $util.Long.prototype.toString.call(message.msgUid) : options.longs === Number ? new $util.LongBits(message.msgUid.low >>> 0, message.msgUid.high >>> 0).toNumber() : message.msgUid;
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                object.channel = options.enums === String ? $root.proto.ChatChannel[message.channel] === undefined ? message.channel : $root.proto.ChatChannel[message.channel] : message.channel;
            if (message.senderId != null && Object.hasOwnProperty.call(message, "senderId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.senderId = typeof message.senderId === "number" ? BigInt(message.senderId) : $util.Long.fromBits(message.senderId.low >>> 0, message.senderId.high >>> 0, false).toBigInt();
                else if (typeof message.senderId === "number")
                    object.senderId = options.longs === String ? String(message.senderId) : message.senderId;
                else
                    object.senderId = options.longs === String ? $util.Long.prototype.toString.call(message.senderId) : options.longs === Number ? new $util.LongBits(message.senderId.low >>> 0, message.senderId.high >>> 0).toNumber() : message.senderId;
            if (message.senderName != null && Object.hasOwnProperty.call(message, "senderName"))
                object.senderName = message.senderName;
            if (message.targetId != null && Object.hasOwnProperty.call(message, "targetId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.targetId = typeof message.targetId === "number" ? BigInt(message.targetId) : $util.Long.fromBits(message.targetId.low >>> 0, message.targetId.high >>> 0, false).toBigInt();
                else if (typeof message.targetId === "number")
                    object.targetId = options.longs === String ? String(message.targetId) : message.targetId;
                else
                    object.targetId = options.longs === String ? $util.Long.prototype.toString.call(message.targetId) : options.longs === Number ? new $util.LongBits(message.targetId.low >>> 0, message.targetId.high >>> 0).toNumber() : message.targetId;
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                object.content = message.content;
            if (message.timestamp != null && Object.hasOwnProperty.call(message, "timestamp"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.timestamp = typeof message.timestamp === "number" ? BigInt(message.timestamp) : $util.Long.fromBits(message.timestamp.low >>> 0, message.timestamp.high >>> 0, false).toBigInt();
                else if (typeof message.timestamp === "number")
                    object.timestamp = options.longs === String ? String(message.timestamp) : message.timestamp;
                else
                    object.timestamp = options.longs === String ? $util.Long.prototype.toString.call(message.timestamp) : options.longs === Number ? new $util.LongBits(message.timestamp.low >>> 0, message.timestamp.high >>> 0).toNumber() : message.timestamp;
            return object;
        };

        /**
         * Converts this ChatMessage to JSON.
         * @function toJSON
         * @memberof proto.ChatMessage
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ChatMessage.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ChatMessage
         * @function getTypeUrl
         * @memberof proto.ChatMessage
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ChatMessage.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ChatMessage";
        };

        return ChatMessage;
    })();

    /**
     * ErrorCode enum.
     * @name proto.ErrorCode
     * @enum {number}
     * @property {number} ErrOk=0 ErrOk value
     * @property {number} ErrUnknown=1 ErrUnknown value
     * @property {number} ErrInvalidParam=2 ErrInvalidParam value
     * @property {number} ErrNotLoggedIn=3 ErrNotLoggedIn value
     * @property {number} ErrServerBusy=4 ErrServerBusy value
     * @property {number} LoginAlreadyLogin=100 LoginAlreadyLogin value
     * @property {number} LoginInvalidAccount=101 LoginInvalidAccount value
     * @property {number} LoginSectorNotFound=102 LoginSectorNotFound value
     * @property {number} BeanNotEnough=200 BeanNotEnough value
     * @property {number} MatchAlreadyInQueue=201 MatchAlreadyInQueue value
     * @property {number} MatchNotInQueue=202 MatchNotInQueue value
     * @property {number} MatchAlreadyInRoom=203 MatchAlreadyInRoom value
     * @property {number} GomokuRoomNotFound=300 GomokuRoomNotFound value
     * @property {number} GomokuNotYourTurn=301 GomokuNotYourTurn value
     * @property {number} GomokuCellOccupied=302 GomokuCellOccupied value
     * @property {number} GomokuOutOfBounds=303 GomokuOutOfBounds value
     * @property {number} GomokuAlreadyFinished=304 GomokuAlreadyFinished value
     * @property {number} GomokuDrawAlreadyPending=305 GomokuDrawAlreadyPending value
     * @property {number} GomokuDrawNoPending=306 GomokuDrawNoPending value
     * @property {number} ChatEmptyContent=400 ChatEmptyContent value
     * @property {number} ChatTooLong=401 ChatTooLong value
     * @property {number} ChatNotInRoom=403 ChatNotInRoom value
     * @property {number} ShopDailyLimit=800 ShopDailyLimit value
     * @property {number} ShopOfferChanged=801 ShopOfferChanged value
     * @property {number} GomokuReplayUnavailable=900 GomokuReplayUnavailable value
     */
    proto.ErrorCode = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "ErrOk"] = 0;
        values[valuesById[1] = "ErrUnknown"] = 1;
        values[valuesById[2] = "ErrInvalidParam"] = 2;
        values[valuesById[3] = "ErrNotLoggedIn"] = 3;
        values[valuesById[4] = "ErrServerBusy"] = 4;
        values[valuesById[100] = "LoginAlreadyLogin"] = 100;
        values[valuesById[101] = "LoginInvalidAccount"] = 101;
        values[valuesById[102] = "LoginSectorNotFound"] = 102;
        values[valuesById[200] = "BeanNotEnough"] = 200;
        values[valuesById[201] = "MatchAlreadyInQueue"] = 201;
        values[valuesById[202] = "MatchNotInQueue"] = 202;
        values[valuesById[203] = "MatchAlreadyInRoom"] = 203;
        values[valuesById[300] = "GomokuRoomNotFound"] = 300;
        values[valuesById[301] = "GomokuNotYourTurn"] = 301;
        values[valuesById[302] = "GomokuCellOccupied"] = 302;
        values[valuesById[303] = "GomokuOutOfBounds"] = 303;
        values[valuesById[304] = "GomokuAlreadyFinished"] = 304;
        values[valuesById[305] = "GomokuDrawAlreadyPending"] = 305;
        values[valuesById[306] = "GomokuDrawNoPending"] = 306;
        values[valuesById[400] = "ChatEmptyContent"] = 400;
        values[valuesById[401] = "ChatTooLong"] = 401;
        values[valuesById[403] = "ChatNotInRoom"] = 403;
        values[valuesById[800] = "ShopDailyLimit"] = 800;
        values[valuesById[801] = "ShopOfferChanged"] = 801;
        values[valuesById[900] = "GomokuReplayUnavailable"] = 900;
        return values;
    })();

    proto.ClientMsg = (function() {

        /**
         * Properties of a ClientMsg.
         * @memberof proto
         * @interface IClientMsg
         * @property {proto.MsgId|null} [msgId] ClientMsg msgId
         * @property {Uint8Array|null} [body] ClientMsg body
         */

        /**
         * Constructs a new ClientMsg.
         * @memberof proto
         * @classdesc Represents a ClientMsg.
         * @implements IClientMsg
         * @constructor
         * @param {proto.IClientMsg=} [properties] Properties to set
         */
        function ClientMsg(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ClientMsg msgId.
         * @member {proto.MsgId} msgId
         * @memberof proto.ClientMsg
         * @instance
         */
        ClientMsg.prototype.msgId = 0;

        /**
         * ClientMsg body.
         * @member {Uint8Array} body
         * @memberof proto.ClientMsg
         * @instance
         */
        ClientMsg.prototype.body = $util.newBuffer([]);

        /**
         * Creates a new ClientMsg instance using the specified properties.
         * @function create
         * @memberof proto.ClientMsg
         * @static
         * @param {proto.IClientMsg=} [properties] Properties to set
         * @returns {proto.ClientMsg} ClientMsg instance
         */
        ClientMsg.create = function create(properties) {
            return new ClientMsg(properties);
        };

        /**
         * Encodes the specified ClientMsg message. Does not implicitly {@link proto.ClientMsg.verify|verify} messages.
         * @function encode
         * @memberof proto.ClientMsg
         * @static
         * @param {proto.IClientMsg} message ClientMsg message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ClientMsg.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.msgId != null && Object.hasOwnProperty.call(message, "msgId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.msgId);
            if (message.body != null && Object.hasOwnProperty.call(message, "body"))
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.body);
            return writer;
        };

        /**
         * Encodes the specified ClientMsg message, length delimited. Does not implicitly {@link proto.ClientMsg.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ClientMsg
         * @static
         * @param {proto.IClientMsg} message ClientMsg message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ClientMsg.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ClientMsg message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ClientMsg
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ClientMsg} ClientMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ClientMsg.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ClientMsg();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.msgId = reader.int32();
                        break;
                    }
                case 2: {
                        message.body = reader.bytes();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ClientMsg message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ClientMsg
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ClientMsg} ClientMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ClientMsg.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ClientMsg message.
         * @function verify
         * @memberof proto.ClientMsg
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ClientMsg.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.msgId != null && Object.hasOwnProperty.call(message, "msgId"))
                switch (message.msgId) {
                default:
                    return "msgId: enum value expected";
                case 0:
                case 101:
                case 102:
                case 103:
                case 104:
                case 105:
                case 106:
                case 107:
                case 108:
                case 150:
                case 152:
                case 154:
                case 156:
                case 158:
                case 162:
                case 201:
                case 202:
                case 203:
                case 204:
                case 250:
                case 301:
                case 302:
                case 303:
                case 304:
                case 305:
                case 306:
                case 307:
                case 308:
                case 350:
                case 352:
                case 354:
                case 356:
                case 358:
                case 360:
                case 401:
                case 402:
                case 403:
                case 404:
                case 450:
                case 701:
                case 702:
                case 801:
                case 802:
                case 803:
                case 804:
                case 850:
                case 901:
                case 902:
                case 903:
                case 904:
                    break;
                }
            if (message.body != null && Object.hasOwnProperty.call(message, "body"))
                if (!(message.body && typeof message.body.length === "number" || $util.isString(message.body)))
                    return "body: buffer expected";
            return null;
        };

        /**
         * Creates a ClientMsg message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ClientMsg
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ClientMsg} ClientMsg
         */
        ClientMsg.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ClientMsg)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ClientMsg: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ClientMsg();
            switch (object.msgId) {
            default:
                if (typeof object.msgId === "number") {
                    message.msgId = object.msgId;
                    break;
                }
                break;
            case "MsgNone":
            case 0:
                message.msgId = 0;
                break;
            case "MsgHeartBeatReq":
            case 101:
                message.msgId = 101;
                break;
            case "MsgHeartBeatResp":
            case 102:
                message.msgId = 102;
                break;
            case "MsgAccountLoginReq":
            case 103:
                message.msgId = 103;
                break;
            case "MsgAccountLoginResp":
            case 104:
                message.msgId = 104;
                break;
            case "MsgSectorListReq":
            case 105:
                message.msgId = 105;
                break;
            case "MsgSectorListResp":
            case 106:
                message.msgId = 106;
                break;
            case "MsgPlayerLoginReq":
            case 107:
                message.msgId = 107;
                break;
            case "MsgPlayerLoginResp":
            case 108:
                message.msgId = 108;
                break;
            case "MsgAccountFailPush":
            case 150:
                message.msgId = 150;
                break;
            case "MsgAccountLogoutPush":
            case 152:
                message.msgId = 152;
                break;
            case "MsgPlayerLoginFinishPush":
            case 154:
                message.msgId = 154;
                break;
            case "MsgPlayerInfoPush":
            case 156:
                message.msgId = 156;
                break;
            case "MsgGameTimeSyncPush":
            case 158:
                message.msgId = 158;
                break;
            case "MsgPlayerDayChangedPush":
            case 162:
                message.msgId = 162;
                break;
            case "MsgGomokuMatchStartReq":
            case 201:
                message.msgId = 201;
                break;
            case "MsgGomokuMatchStartResp":
            case 202:
                message.msgId = 202;
                break;
            case "MsgGomokuMatchCancelReq":
            case 203:
                message.msgId = 203;
                break;
            case "MsgGomokuMatchCancelResp":
            case 204:
                message.msgId = 204;
                break;
            case "MsgGomokuMatchSuccessPush":
            case 250:
                message.msgId = 250;
                break;
            case "MsgGomokuMoveReq":
            case 301:
                message.msgId = 301;
                break;
            case "MsgGomokuMoveResp":
            case 302:
                message.msgId = 302;
                break;
            case "MsgGomokuResignReq":
            case 303:
                message.msgId = 303;
                break;
            case "MsgGomokuResignResp":
            case 304:
                message.msgId = 304;
                break;
            case "MsgGomokuDrawOfferReq":
            case 305:
                message.msgId = 305;
                break;
            case "MsgGomokuDrawOfferResp":
            case 306:
                message.msgId = 306;
                break;
            case "MsgGomokuDrawRespondReq":
            case 307:
                message.msgId = 307;
                break;
            case "MsgGomokuDrawRespondResp":
            case 308:
                message.msgId = 308;
                break;
            case "MsgGomokuRoomSnapshotPush":
            case 350:
                message.msgId = 350;
                break;
            case "MsgGomokuMovePush":
            case 352:
                message.msgId = 352;
                break;
            case "MsgGomokuDrawOfferPush":
            case 354:
                message.msgId = 354;
                break;
            case "MsgGomokuDrawResultPush":
            case 356:
                message.msgId = 356;
                break;
            case "MsgGomokuGameOverPush":
            case 358:
                message.msgId = 358;
                break;
            case "MsgGomokuPlayerStatusPush":
            case 360:
                message.msgId = 360;
                break;
            case "MsgChatSendReq":
            case 401:
                message.msgId = 401;
                break;
            case "MsgChatSendResp":
            case 402:
                message.msgId = 402;
                break;
            case "MsgChatHistoryReq":
            case 403:
                message.msgId = 403;
                break;
            case "MsgChatHistoryResp":
            case 404:
                message.msgId = 404;
                break;
            case "MsgChatMessagePush":
            case 450:
                message.msgId = 450;
                break;
            case "MsgRankListReq":
            case 701:
                message.msgId = 701;
                break;
            case "MsgRankListResp":
            case 702:
                message.msgId = 702;
                break;
            case "MsgShopListReq":
            case 801:
                message.msgId = 801;
                break;
            case "MsgShopListResp":
            case 802:
                message.msgId = 802;
                break;
            case "MsgShopBuyReq":
            case 803:
                message.msgId = 803;
                break;
            case "MsgShopBuyResp":
            case 804:
                message.msgId = 804;
                break;
            case "MsgShopShelfPush":
            case 850:
                message.msgId = 850;
                break;
            case "MsgGomokuReplayListReq":
            case 901:
                message.msgId = 901;
                break;
            case "MsgGomokuReplayListResp":
            case 902:
                message.msgId = 902;
                break;
            case "MsgGomokuReplayPlayReq":
            case 903:
                message.msgId = 903;
                break;
            case "MsgGomokuReplayPlayResp":
            case 904:
                message.msgId = 904;
                break;
            }
            if (object.body != null)
                if (typeof object.body === "string")
                    $util.base64.decode(object.body, message.body = $util.newBuffer($util.base64.length(object.body)), 0);
                else if (object.body.length >= 0)
                    message.body = object.body;
            return message;
        };

        /**
         * Creates a plain object from a ClientMsg message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ClientMsg
         * @static
         * @param {proto.ClientMsg} message ClientMsg
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ClientMsg.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.msgId = options.enums === String ? "MsgNone" : 0;
                if (options.bytes === String)
                    object.body = "";
                else {
                    object.body = [];
                    if (options.bytes !== Array)
                        object.body = $util.newBuffer(object.body);
                }
            }
            if (message.msgId != null && Object.hasOwnProperty.call(message, "msgId"))
                object.msgId = options.enums === String ? $root.proto.MsgId[message.msgId] === undefined ? message.msgId : $root.proto.MsgId[message.msgId] : message.msgId;
            if (message.body != null && Object.hasOwnProperty.call(message, "body"))
                object.body = options.bytes === String ? $util.base64.encode(message.body, 0, message.body.length) : options.bytes === Array ? Array.prototype.slice.call(message.body) : message.body;
            return object;
        };

        /**
         * Converts this ClientMsg to JSON.
         * @function toJSON
         * @memberof proto.ClientMsg
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ClientMsg.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ClientMsg
         * @function getTypeUrl
         * @memberof proto.ClientMsg
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ClientMsg.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ClientMsg";
        };

        return ClientMsg;
    })();

    /**
     * LoginType enum.
     * @name proto.LoginType
     * @enum {number}
     * @property {number} LoginUnknown=0 LoginUnknown value
     * @property {number} LoginDebug=1 LoginDebug value
     */
    proto.LoginType = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "LoginUnknown"] = 0;
        values[valuesById[1] = "LoginDebug"] = 1;
        return values;
    })();

    proto.HeadProfile = (function() {

        /**
         * Properties of a HeadProfile.
         * @memberof proto
         * @interface IHeadProfile
         * @property {number|null} [avatarId] HeadProfile avatarId
         * @property {number|null} [frameId] HeadProfile frameId
         */

        /**
         * Constructs a new HeadProfile.
         * @memberof proto
         * @classdesc Represents a HeadProfile.
         * @implements IHeadProfile
         * @constructor
         * @param {proto.IHeadProfile=} [properties] Properties to set
         */
        function HeadProfile(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HeadProfile avatarId.
         * @member {number} avatarId
         * @memberof proto.HeadProfile
         * @instance
         */
        HeadProfile.prototype.avatarId = 0;

        /**
         * HeadProfile frameId.
         * @member {number} frameId
         * @memberof proto.HeadProfile
         * @instance
         */
        HeadProfile.prototype.frameId = 0;

        /**
         * Creates a new HeadProfile instance using the specified properties.
         * @function create
         * @memberof proto.HeadProfile
         * @static
         * @param {proto.IHeadProfile=} [properties] Properties to set
         * @returns {proto.HeadProfile} HeadProfile instance
         */
        HeadProfile.create = function create(properties) {
            return new HeadProfile(properties);
        };

        /**
         * Encodes the specified HeadProfile message. Does not implicitly {@link proto.HeadProfile.verify|verify} messages.
         * @function encode
         * @memberof proto.HeadProfile
         * @static
         * @param {proto.IHeadProfile} message HeadProfile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HeadProfile.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.avatarId != null && Object.hasOwnProperty.call(message, "avatarId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.avatarId);
            if (message.frameId != null && Object.hasOwnProperty.call(message, "frameId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.frameId);
            return writer;
        };

        /**
         * Encodes the specified HeadProfile message, length delimited. Does not implicitly {@link proto.HeadProfile.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.HeadProfile
         * @static
         * @param {proto.IHeadProfile} message HeadProfile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HeadProfile.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a HeadProfile message from the specified reader or buffer.
         * @function decode
         * @memberof proto.HeadProfile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.HeadProfile} HeadProfile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HeadProfile.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.HeadProfile();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.avatarId = reader.int32();
                        break;
                    }
                case 2: {
                        message.frameId = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a HeadProfile message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.HeadProfile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.HeadProfile} HeadProfile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HeadProfile.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HeadProfile message.
         * @function verify
         * @memberof proto.HeadProfile
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HeadProfile.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.avatarId != null && Object.hasOwnProperty.call(message, "avatarId"))
                if (!$util.isInteger(message.avatarId))
                    return "avatarId: integer expected";
            if (message.frameId != null && Object.hasOwnProperty.call(message, "frameId"))
                if (!$util.isInteger(message.frameId))
                    return "frameId: integer expected";
            return null;
        };

        /**
         * Creates a HeadProfile message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.HeadProfile
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.HeadProfile} HeadProfile
         */
        HeadProfile.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.HeadProfile)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.HeadProfile: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.HeadProfile();
            if (object.avatarId != null)
                message.avatarId = object.avatarId | 0;
            if (object.frameId != null)
                message.frameId = object.frameId | 0;
            return message;
        };

        /**
         * Creates a plain object from a HeadProfile message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.HeadProfile
         * @static
         * @param {proto.HeadProfile} message HeadProfile
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        HeadProfile.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.avatarId = 0;
                object.frameId = 0;
            }
            if (message.avatarId != null && Object.hasOwnProperty.call(message, "avatarId"))
                object.avatarId = message.avatarId;
            if (message.frameId != null && Object.hasOwnProperty.call(message, "frameId"))
                object.frameId = message.frameId;
            return object;
        };

        /**
         * Converts this HeadProfile to JSON.
         * @function toJSON
         * @memberof proto.HeadProfile
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        HeadProfile.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for HeadProfile
         * @function getTypeUrl
         * @memberof proto.HeadProfile
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        HeadProfile.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.HeadProfile";
        };

        return HeadProfile;
    })();

    proto.PlayerBrief = (function() {

        /**
         * Properties of a PlayerBrief.
         * @memberof proto
         * @interface IPlayerBrief
         * @property {number|Long|null} [playerId] PlayerBrief playerId
         * @property {string|null} [nickname] PlayerBrief nickname
         * @property {number|null} [score] PlayerBrief score
         * @property {number|Long|null} [beans] PlayerBrief beans
         * @property {boolean|null} [online] PlayerBrief online
         * @property {proto.IHeadProfile|null} [head] PlayerBrief head
         * @property {proto.IGomokuStatsBrief|null} [gomokuStats] PlayerBrief gomokuStats
         * @property {number|null} [sectorId] PlayerBrief sectorId
         */

        /**
         * Constructs a new PlayerBrief.
         * @memberof proto
         * @classdesc Represents a PlayerBrief.
         * @implements IPlayerBrief
         * @constructor
         * @param {proto.IPlayerBrief=} [properties] Properties to set
         */
        function PlayerBrief(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayerBrief playerId.
         * @member {number|Long} playerId
         * @memberof proto.PlayerBrief
         * @instance
         */
        PlayerBrief.prototype.playerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PlayerBrief nickname.
         * @member {string} nickname
         * @memberof proto.PlayerBrief
         * @instance
         */
        PlayerBrief.prototype.nickname = "";

        /**
         * PlayerBrief score.
         * @member {number} score
         * @memberof proto.PlayerBrief
         * @instance
         */
        PlayerBrief.prototype.score = 0;

        /**
         * PlayerBrief beans.
         * @member {number|Long} beans
         * @memberof proto.PlayerBrief
         * @instance
         */
        PlayerBrief.prototype.beans = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PlayerBrief online.
         * @member {boolean} online
         * @memberof proto.PlayerBrief
         * @instance
         */
        PlayerBrief.prototype.online = false;

        /**
         * PlayerBrief head.
         * @member {proto.IHeadProfile|null|undefined} head
         * @memberof proto.PlayerBrief
         * @instance
         */
        PlayerBrief.prototype.head = null;

        /**
         * PlayerBrief gomokuStats.
         * @member {proto.IGomokuStatsBrief|null|undefined} gomokuStats
         * @memberof proto.PlayerBrief
         * @instance
         */
        PlayerBrief.prototype.gomokuStats = null;

        /**
         * PlayerBrief sectorId.
         * @member {number} sectorId
         * @memberof proto.PlayerBrief
         * @instance
         */
        PlayerBrief.prototype.sectorId = 0;

        /**
         * Creates a new PlayerBrief instance using the specified properties.
         * @function create
         * @memberof proto.PlayerBrief
         * @static
         * @param {proto.IPlayerBrief=} [properties] Properties to set
         * @returns {proto.PlayerBrief} PlayerBrief instance
         */
        PlayerBrief.create = function create(properties) {
            return new PlayerBrief(properties);
        };

        /**
         * Encodes the specified PlayerBrief message. Does not implicitly {@link proto.PlayerBrief.verify|verify} messages.
         * @function encode
         * @memberof proto.PlayerBrief
         * @static
         * @param {proto.IPlayerBrief} message PlayerBrief message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerBrief.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.playerId);
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.nickname);
            if (message.score != null && Object.hasOwnProperty.call(message, "score"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.score);
            if (message.beans != null && Object.hasOwnProperty.call(message, "beans"))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.beans);
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                writer.uint32(/* id 5, wireType 0 =*/40).bool(message.online);
            if (message.head != null && Object.hasOwnProperty.call(message, "head"))
                $root.proto.HeadProfile.encode(message.head, writer.uint32(/* id 6, wireType 2 =*/50).fork(), q + 1).ldelim();
            if (message.gomokuStats != null && Object.hasOwnProperty.call(message, "gomokuStats"))
                $root.proto.GomokuStatsBrief.encode(message.gomokuStats, writer.uint32(/* id 7, wireType 2 =*/58).fork(), q + 1).ldelim();
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.sectorId);
            return writer;
        };

        /**
         * Encodes the specified PlayerBrief message, length delimited. Does not implicitly {@link proto.PlayerBrief.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.PlayerBrief
         * @static
         * @param {proto.IPlayerBrief} message PlayerBrief message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerBrief.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a PlayerBrief message from the specified reader or buffer.
         * @function decode
         * @memberof proto.PlayerBrief
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.PlayerBrief} PlayerBrief
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerBrief.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.PlayerBrief();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.playerId = reader.int64();
                        break;
                    }
                case 2: {
                        message.nickname = reader.string();
                        break;
                    }
                case 3: {
                        message.score = reader.int32();
                        break;
                    }
                case 4: {
                        message.beans = reader.int64();
                        break;
                    }
                case 5: {
                        message.online = reader.bool();
                        break;
                    }
                case 6: {
                        message.head = $root.proto.HeadProfile.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 7: {
                        message.gomokuStats = $root.proto.GomokuStatsBrief.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 8: {
                        message.sectorId = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a PlayerBrief message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.PlayerBrief
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.PlayerBrief} PlayerBrief
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerBrief.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlayerBrief message.
         * @function verify
         * @memberof proto.PlayerBrief
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlayerBrief.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (!$util.isInteger(message.playerId) && !(message.playerId && $util.isInteger(message.playerId.low) && $util.isInteger(message.playerId.high)))
                    return "playerId: integer|Long expected";
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                if (!$util.isString(message.nickname))
                    return "nickname: string expected";
            if (message.score != null && Object.hasOwnProperty.call(message, "score"))
                if (!$util.isInteger(message.score))
                    return "score: integer expected";
            if (message.beans != null && Object.hasOwnProperty.call(message, "beans"))
                if (!$util.isInteger(message.beans) && !(message.beans && $util.isInteger(message.beans.low) && $util.isInteger(message.beans.high)))
                    return "beans: integer|Long expected";
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                if (typeof message.online !== "boolean")
                    return "online: boolean expected";
            if (message.head != null && Object.hasOwnProperty.call(message, "head")) {
                let error = $root.proto.HeadProfile.verify(message.head, long + 1);
                if (error)
                    return "head." + error;
            }
            if (message.gomokuStats != null && Object.hasOwnProperty.call(message, "gomokuStats")) {
                let error = $root.proto.GomokuStatsBrief.verify(message.gomokuStats, long + 1);
                if (error)
                    return "gomokuStats." + error;
            }
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                if (!$util.isInteger(message.sectorId))
                    return "sectorId: integer expected";
            return null;
        };

        /**
         * Creates a PlayerBrief message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.PlayerBrief
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.PlayerBrief} PlayerBrief
         */
        PlayerBrief.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.PlayerBrief)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.PlayerBrief: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.PlayerBrief();
            if (object.playerId != null)
                if ($util.Long)
                    message.playerId = $util.Long.fromValue(object.playerId, false);
                else if (typeof object.playerId === "string")
                    message.playerId = parseInt(object.playerId, 10);
                else if (typeof object.playerId === "number")
                    message.playerId = object.playerId;
                else if (typeof object.playerId === "object")
                    message.playerId = new $util.LongBits(object.playerId.low >>> 0, object.playerId.high >>> 0).toNumber();
            if (object.nickname != null)
                message.nickname = String(object.nickname);
            if (object.score != null)
                message.score = object.score | 0;
            if (object.beans != null)
                if ($util.Long)
                    message.beans = $util.Long.fromValue(object.beans, false);
                else if (typeof object.beans === "string")
                    message.beans = parseInt(object.beans, 10);
                else if (typeof object.beans === "number")
                    message.beans = object.beans;
                else if (typeof object.beans === "object")
                    message.beans = new $util.LongBits(object.beans.low >>> 0, object.beans.high >>> 0).toNumber();
            if (object.online != null)
                message.online = Boolean(object.online);
            if (object.head != null) {
                if (!$util.isObject(object.head))
                    throw TypeError(".proto.PlayerBrief.head: object expected");
                message.head = $root.proto.HeadProfile.fromObject(object.head, long + 1);
            }
            if (object.gomokuStats != null) {
                if (!$util.isObject(object.gomokuStats))
                    throw TypeError(".proto.PlayerBrief.gomokuStats: object expected");
                message.gomokuStats = $root.proto.GomokuStatsBrief.fromObject(object.gomokuStats, long + 1);
            }
            if (object.sectorId != null)
                message.sectorId = object.sectorId | 0;
            return message;
        };

        /**
         * Creates a plain object from a PlayerBrief message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.PlayerBrief
         * @static
         * @param {proto.PlayerBrief} message PlayerBrief
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PlayerBrief.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.playerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.playerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.nickname = "";
                object.score = 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.beans = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.beans = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.online = false;
                object.head = null;
                object.gomokuStats = null;
                object.sectorId = 0;
            }
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.playerId = typeof message.playerId === "number" ? BigInt(message.playerId) : $util.Long.fromBits(message.playerId.low >>> 0, message.playerId.high >>> 0, false).toBigInt();
                else if (typeof message.playerId === "number")
                    object.playerId = options.longs === String ? String(message.playerId) : message.playerId;
                else
                    object.playerId = options.longs === String ? $util.Long.prototype.toString.call(message.playerId) : options.longs === Number ? new $util.LongBits(message.playerId.low >>> 0, message.playerId.high >>> 0).toNumber() : message.playerId;
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                object.nickname = message.nickname;
            if (message.score != null && Object.hasOwnProperty.call(message, "score"))
                object.score = message.score;
            if (message.beans != null && Object.hasOwnProperty.call(message, "beans"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.beans = typeof message.beans === "number" ? BigInt(message.beans) : $util.Long.fromBits(message.beans.low >>> 0, message.beans.high >>> 0, false).toBigInt();
                else if (typeof message.beans === "number")
                    object.beans = options.longs === String ? String(message.beans) : message.beans;
                else
                    object.beans = options.longs === String ? $util.Long.prototype.toString.call(message.beans) : options.longs === Number ? new $util.LongBits(message.beans.low >>> 0, message.beans.high >>> 0).toNumber() : message.beans;
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                object.online = message.online;
            if (message.head != null && Object.hasOwnProperty.call(message, "head"))
                object.head = $root.proto.HeadProfile.toObject(message.head, options, q + 1);
            if (message.gomokuStats != null && Object.hasOwnProperty.call(message, "gomokuStats"))
                object.gomokuStats = $root.proto.GomokuStatsBrief.toObject(message.gomokuStats, options, q + 1);
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                object.sectorId = message.sectorId;
            return object;
        };

        /**
         * Converts this PlayerBrief to JSON.
         * @function toJSON
         * @memberof proto.PlayerBrief
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PlayerBrief.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PlayerBrief
         * @function getTypeUrl
         * @memberof proto.PlayerBrief
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PlayerBrief.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.PlayerBrief";
        };

        return PlayerBrief;
    })();

    proto.GomokuStatsBrief = (function() {

        /**
         * Properties of a GomokuStatsBrief.
         * @memberof proto
         * @interface IGomokuStatsBrief
         * @property {number|null} [wins] GomokuStatsBrief wins
         * @property {number|null} [losses] GomokuStatsBrief losses
         * @property {number|null} [draws] GomokuStatsBrief draws
         */

        /**
         * Constructs a new GomokuStatsBrief.
         * @memberof proto
         * @classdesc Represents a GomokuStatsBrief.
         * @implements IGomokuStatsBrief
         * @constructor
         * @param {proto.IGomokuStatsBrief=} [properties] Properties to set
         */
        function GomokuStatsBrief(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuStatsBrief wins.
         * @member {number} wins
         * @memberof proto.GomokuStatsBrief
         * @instance
         */
        GomokuStatsBrief.prototype.wins = 0;

        /**
         * GomokuStatsBrief losses.
         * @member {number} losses
         * @memberof proto.GomokuStatsBrief
         * @instance
         */
        GomokuStatsBrief.prototype.losses = 0;

        /**
         * GomokuStatsBrief draws.
         * @member {number} draws
         * @memberof proto.GomokuStatsBrief
         * @instance
         */
        GomokuStatsBrief.prototype.draws = 0;

        /**
         * Creates a new GomokuStatsBrief instance using the specified properties.
         * @function create
         * @memberof proto.GomokuStatsBrief
         * @static
         * @param {proto.IGomokuStatsBrief=} [properties] Properties to set
         * @returns {proto.GomokuStatsBrief} GomokuStatsBrief instance
         */
        GomokuStatsBrief.create = function create(properties) {
            return new GomokuStatsBrief(properties);
        };

        /**
         * Encodes the specified GomokuStatsBrief message. Does not implicitly {@link proto.GomokuStatsBrief.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuStatsBrief
         * @static
         * @param {proto.IGomokuStatsBrief} message GomokuStatsBrief message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuStatsBrief.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.wins != null && Object.hasOwnProperty.call(message, "wins"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.wins);
            if (message.losses != null && Object.hasOwnProperty.call(message, "losses"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.losses);
            if (message.draws != null && Object.hasOwnProperty.call(message, "draws"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.draws);
            return writer;
        };

        /**
         * Encodes the specified GomokuStatsBrief message, length delimited. Does not implicitly {@link proto.GomokuStatsBrief.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuStatsBrief
         * @static
         * @param {proto.IGomokuStatsBrief} message GomokuStatsBrief message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuStatsBrief.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuStatsBrief message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuStatsBrief
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuStatsBrief} GomokuStatsBrief
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuStatsBrief.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuStatsBrief();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.wins = reader.int32();
                        break;
                    }
                case 2: {
                        message.losses = reader.int32();
                        break;
                    }
                case 3: {
                        message.draws = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuStatsBrief message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuStatsBrief
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuStatsBrief} GomokuStatsBrief
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuStatsBrief.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuStatsBrief message.
         * @function verify
         * @memberof proto.GomokuStatsBrief
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuStatsBrief.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.wins != null && Object.hasOwnProperty.call(message, "wins"))
                if (!$util.isInteger(message.wins))
                    return "wins: integer expected";
            if (message.losses != null && Object.hasOwnProperty.call(message, "losses"))
                if (!$util.isInteger(message.losses))
                    return "losses: integer expected";
            if (message.draws != null && Object.hasOwnProperty.call(message, "draws"))
                if (!$util.isInteger(message.draws))
                    return "draws: integer expected";
            return null;
        };

        /**
         * Creates a GomokuStatsBrief message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuStatsBrief
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuStatsBrief} GomokuStatsBrief
         */
        GomokuStatsBrief.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuStatsBrief)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuStatsBrief: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuStatsBrief();
            if (object.wins != null)
                message.wins = object.wins | 0;
            if (object.losses != null)
                message.losses = object.losses | 0;
            if (object.draws != null)
                message.draws = object.draws | 0;
            return message;
        };

        /**
         * Creates a plain object from a GomokuStatsBrief message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuStatsBrief
         * @static
         * @param {proto.GomokuStatsBrief} message GomokuStatsBrief
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuStatsBrief.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.wins = 0;
                object.losses = 0;
                object.draws = 0;
            }
            if (message.wins != null && Object.hasOwnProperty.call(message, "wins"))
                object.wins = message.wins;
            if (message.losses != null && Object.hasOwnProperty.call(message, "losses"))
                object.losses = message.losses;
            if (message.draws != null && Object.hasOwnProperty.call(message, "draws"))
                object.draws = message.draws;
            return object;
        };

        /**
         * Converts this GomokuStatsBrief to JSON.
         * @function toJSON
         * @memberof proto.GomokuStatsBrief
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuStatsBrief.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuStatsBrief
         * @function getTypeUrl
         * @memberof proto.GomokuStatsBrief
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuStatsBrief.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuStatsBrief";
        };

        return GomokuStatsBrief;
    })();

    proto.SectorInfo = (function() {

        /**
         * Properties of a SectorInfo.
         * @memberof proto
         * @interface ISectorInfo
         * @property {number|null} [sectorId] SectorInfo sectorId
         * @property {string|null} [sectorName] SectorInfo sectorName
         * @property {number|null} [status] SectorInfo status
         * @property {boolean|null} [hasRole] SectorInfo hasRole
         * @property {string|null} [roleNickname] SectorInfo roleNickname
         */

        /**
         * Constructs a new SectorInfo.
         * @memberof proto
         * @classdesc Represents a SectorInfo.
         * @implements ISectorInfo
         * @constructor
         * @param {proto.ISectorInfo=} [properties] Properties to set
         */
        function SectorInfo(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SectorInfo sectorId.
         * @member {number} sectorId
         * @memberof proto.SectorInfo
         * @instance
         */
        SectorInfo.prototype.sectorId = 0;

        /**
         * SectorInfo sectorName.
         * @member {string} sectorName
         * @memberof proto.SectorInfo
         * @instance
         */
        SectorInfo.prototype.sectorName = "";

        /**
         * SectorInfo status.
         * @member {number} status
         * @memberof proto.SectorInfo
         * @instance
         */
        SectorInfo.prototype.status = 0;

        /**
         * SectorInfo hasRole.
         * @member {boolean} hasRole
         * @memberof proto.SectorInfo
         * @instance
         */
        SectorInfo.prototype.hasRole = false;

        /**
         * SectorInfo roleNickname.
         * @member {string} roleNickname
         * @memberof proto.SectorInfo
         * @instance
         */
        SectorInfo.prototype.roleNickname = "";

        /**
         * Creates a new SectorInfo instance using the specified properties.
         * @function create
         * @memberof proto.SectorInfo
         * @static
         * @param {proto.ISectorInfo=} [properties] Properties to set
         * @returns {proto.SectorInfo} SectorInfo instance
         */
        SectorInfo.create = function create(properties) {
            return new SectorInfo(properties);
        };

        /**
         * Encodes the specified SectorInfo message. Does not implicitly {@link proto.SectorInfo.verify|verify} messages.
         * @function encode
         * @memberof proto.SectorInfo
         * @static
         * @param {proto.ISectorInfo} message SectorInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SectorInfo.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.sectorId);
            if (message.sectorName != null && Object.hasOwnProperty.call(message, "sectorName"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.sectorName);
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.status);
            if (message.hasRole != null && Object.hasOwnProperty.call(message, "hasRole"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.hasRole);
            if (message.roleNickname != null && Object.hasOwnProperty.call(message, "roleNickname"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.roleNickname);
            return writer;
        };

        /**
         * Encodes the specified SectorInfo message, length delimited. Does not implicitly {@link proto.SectorInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.SectorInfo
         * @static
         * @param {proto.ISectorInfo} message SectorInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SectorInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a SectorInfo message from the specified reader or buffer.
         * @function decode
         * @memberof proto.SectorInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.SectorInfo} SectorInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SectorInfo.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.SectorInfo();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.sectorId = reader.int32();
                        break;
                    }
                case 2: {
                        message.sectorName = reader.string();
                        break;
                    }
                case 3: {
                        message.status = reader.int32();
                        break;
                    }
                case 4: {
                        message.hasRole = reader.bool();
                        break;
                    }
                case 5: {
                        message.roleNickname = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a SectorInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.SectorInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.SectorInfo} SectorInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SectorInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SectorInfo message.
         * @function verify
         * @memberof proto.SectorInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SectorInfo.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                if (!$util.isInteger(message.sectorId))
                    return "sectorId: integer expected";
            if (message.sectorName != null && Object.hasOwnProperty.call(message, "sectorName"))
                if (!$util.isString(message.sectorName))
                    return "sectorName: string expected";
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                if (!$util.isInteger(message.status))
                    return "status: integer expected";
            if (message.hasRole != null && Object.hasOwnProperty.call(message, "hasRole"))
                if (typeof message.hasRole !== "boolean")
                    return "hasRole: boolean expected";
            if (message.roleNickname != null && Object.hasOwnProperty.call(message, "roleNickname"))
                if (!$util.isString(message.roleNickname))
                    return "roleNickname: string expected";
            return null;
        };

        /**
         * Creates a SectorInfo message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.SectorInfo
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.SectorInfo} SectorInfo
         */
        SectorInfo.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.SectorInfo)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.SectorInfo: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.SectorInfo();
            if (object.sectorId != null)
                message.sectorId = object.sectorId | 0;
            if (object.sectorName != null)
                message.sectorName = String(object.sectorName);
            if (object.status != null)
                message.status = object.status | 0;
            if (object.hasRole != null)
                message.hasRole = Boolean(object.hasRole);
            if (object.roleNickname != null)
                message.roleNickname = String(object.roleNickname);
            return message;
        };

        /**
         * Creates a plain object from a SectorInfo message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.SectorInfo
         * @static
         * @param {proto.SectorInfo} message SectorInfo
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SectorInfo.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.sectorId = 0;
                object.sectorName = "";
                object.status = 0;
                object.hasRole = false;
                object.roleNickname = "";
            }
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                object.sectorId = message.sectorId;
            if (message.sectorName != null && Object.hasOwnProperty.call(message, "sectorName"))
                object.sectorName = message.sectorName;
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                object.status = message.status;
            if (message.hasRole != null && Object.hasOwnProperty.call(message, "hasRole"))
                object.hasRole = message.hasRole;
            if (message.roleNickname != null && Object.hasOwnProperty.call(message, "roleNickname"))
                object.roleNickname = message.roleNickname;
            return object;
        };

        /**
         * Converts this SectorInfo to JSON.
         * @function toJSON
         * @memberof proto.SectorInfo
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SectorInfo.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for SectorInfo
         * @function getTypeUrl
         * @memberof proto.SectorInfo
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SectorInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.SectorInfo";
        };

        return SectorInfo;
    })();

    /**
     * MsgId enum.
     * @name proto.MsgId
     * @enum {number}
     * @property {number} MsgNone=0 MsgNone value
     * @property {number} MsgHeartBeatReq=101 MsgHeartBeatReq value
     * @property {number} MsgHeartBeatResp=102 MsgHeartBeatResp value
     * @property {number} MsgAccountLoginReq=103 MsgAccountLoginReq value
     * @property {number} MsgAccountLoginResp=104 MsgAccountLoginResp value
     * @property {number} MsgSectorListReq=105 MsgSectorListReq value
     * @property {number} MsgSectorListResp=106 MsgSectorListResp value
     * @property {number} MsgPlayerLoginReq=107 MsgPlayerLoginReq value
     * @property {number} MsgPlayerLoginResp=108 MsgPlayerLoginResp value
     * @property {number} MsgAccountFailPush=150 MsgAccountFailPush value
     * @property {number} MsgAccountLogoutPush=152 MsgAccountLogoutPush value
     * @property {number} MsgPlayerLoginFinishPush=154 MsgPlayerLoginFinishPush value
     * @property {number} MsgPlayerInfoPush=156 MsgPlayerInfoPush value
     * @property {number} MsgGameTimeSyncPush=158 MsgGameTimeSyncPush value
     * @property {number} MsgPlayerDayChangedPush=162 MsgPlayerDayChangedPush value
     * @property {number} MsgGomokuMatchStartReq=201 MsgGomokuMatchStartReq value
     * @property {number} MsgGomokuMatchStartResp=202 MsgGomokuMatchStartResp value
     * @property {number} MsgGomokuMatchCancelReq=203 MsgGomokuMatchCancelReq value
     * @property {number} MsgGomokuMatchCancelResp=204 MsgGomokuMatchCancelResp value
     * @property {number} MsgGomokuMatchSuccessPush=250 MsgGomokuMatchSuccessPush value
     * @property {number} MsgGomokuMoveReq=301 MsgGomokuMoveReq value
     * @property {number} MsgGomokuMoveResp=302 MsgGomokuMoveResp value
     * @property {number} MsgGomokuResignReq=303 MsgGomokuResignReq value
     * @property {number} MsgGomokuResignResp=304 MsgGomokuResignResp value
     * @property {number} MsgGomokuDrawOfferReq=305 MsgGomokuDrawOfferReq value
     * @property {number} MsgGomokuDrawOfferResp=306 MsgGomokuDrawOfferResp value
     * @property {number} MsgGomokuDrawRespondReq=307 MsgGomokuDrawRespondReq value
     * @property {number} MsgGomokuDrawRespondResp=308 MsgGomokuDrawRespondResp value
     * @property {number} MsgGomokuRoomSnapshotPush=350 MsgGomokuRoomSnapshotPush value
     * @property {number} MsgGomokuMovePush=352 MsgGomokuMovePush value
     * @property {number} MsgGomokuDrawOfferPush=354 MsgGomokuDrawOfferPush value
     * @property {number} MsgGomokuDrawResultPush=356 MsgGomokuDrawResultPush value
     * @property {number} MsgGomokuGameOverPush=358 MsgGomokuGameOverPush value
     * @property {number} MsgGomokuPlayerStatusPush=360 MsgGomokuPlayerStatusPush value
     * @property {number} MsgChatSendReq=401 MsgChatSendReq value
     * @property {number} MsgChatSendResp=402 MsgChatSendResp value
     * @property {number} MsgChatHistoryReq=403 MsgChatHistoryReq value
     * @property {number} MsgChatHistoryResp=404 MsgChatHistoryResp value
     * @property {number} MsgChatMessagePush=450 MsgChatMessagePush value
     * @property {number} MsgRankListReq=701 MsgRankListReq value
     * @property {number} MsgRankListResp=702 MsgRankListResp value
     * @property {number} MsgShopListReq=801 MsgShopListReq value
     * @property {number} MsgShopListResp=802 MsgShopListResp value
     * @property {number} MsgShopBuyReq=803 MsgShopBuyReq value
     * @property {number} MsgShopBuyResp=804 MsgShopBuyResp value
     * @property {number} MsgShopShelfPush=850 MsgShopShelfPush value
     * @property {number} MsgGomokuReplayListReq=901 MsgGomokuReplayListReq value
     * @property {number} MsgGomokuReplayListResp=902 MsgGomokuReplayListResp value
     * @property {number} MsgGomokuReplayPlayReq=903 MsgGomokuReplayPlayReq value
     * @property {number} MsgGomokuReplayPlayResp=904 MsgGomokuReplayPlayResp value
     */
    proto.MsgId = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "MsgNone"] = 0;
        values[valuesById[101] = "MsgHeartBeatReq"] = 101;
        values[valuesById[102] = "MsgHeartBeatResp"] = 102;
        values[valuesById[103] = "MsgAccountLoginReq"] = 103;
        values[valuesById[104] = "MsgAccountLoginResp"] = 104;
        values[valuesById[105] = "MsgSectorListReq"] = 105;
        values[valuesById[106] = "MsgSectorListResp"] = 106;
        values[valuesById[107] = "MsgPlayerLoginReq"] = 107;
        values[valuesById[108] = "MsgPlayerLoginResp"] = 108;
        values[valuesById[150] = "MsgAccountFailPush"] = 150;
        values[valuesById[152] = "MsgAccountLogoutPush"] = 152;
        values[valuesById[154] = "MsgPlayerLoginFinishPush"] = 154;
        values[valuesById[156] = "MsgPlayerInfoPush"] = 156;
        values[valuesById[158] = "MsgGameTimeSyncPush"] = 158;
        values[valuesById[162] = "MsgPlayerDayChangedPush"] = 162;
        values[valuesById[201] = "MsgGomokuMatchStartReq"] = 201;
        values[valuesById[202] = "MsgGomokuMatchStartResp"] = 202;
        values[valuesById[203] = "MsgGomokuMatchCancelReq"] = 203;
        values[valuesById[204] = "MsgGomokuMatchCancelResp"] = 204;
        values[valuesById[250] = "MsgGomokuMatchSuccessPush"] = 250;
        values[valuesById[301] = "MsgGomokuMoveReq"] = 301;
        values[valuesById[302] = "MsgGomokuMoveResp"] = 302;
        values[valuesById[303] = "MsgGomokuResignReq"] = 303;
        values[valuesById[304] = "MsgGomokuResignResp"] = 304;
        values[valuesById[305] = "MsgGomokuDrawOfferReq"] = 305;
        values[valuesById[306] = "MsgGomokuDrawOfferResp"] = 306;
        values[valuesById[307] = "MsgGomokuDrawRespondReq"] = 307;
        values[valuesById[308] = "MsgGomokuDrawRespondResp"] = 308;
        values[valuesById[350] = "MsgGomokuRoomSnapshotPush"] = 350;
        values[valuesById[352] = "MsgGomokuMovePush"] = 352;
        values[valuesById[354] = "MsgGomokuDrawOfferPush"] = 354;
        values[valuesById[356] = "MsgGomokuDrawResultPush"] = 356;
        values[valuesById[358] = "MsgGomokuGameOverPush"] = 358;
        values[valuesById[360] = "MsgGomokuPlayerStatusPush"] = 360;
        values[valuesById[401] = "MsgChatSendReq"] = 401;
        values[valuesById[402] = "MsgChatSendResp"] = 402;
        values[valuesById[403] = "MsgChatHistoryReq"] = 403;
        values[valuesById[404] = "MsgChatHistoryResp"] = 404;
        values[valuesById[450] = "MsgChatMessagePush"] = 450;
        values[valuesById[701] = "MsgRankListReq"] = 701;
        values[valuesById[702] = "MsgRankListResp"] = 702;
        values[valuesById[801] = "MsgShopListReq"] = 801;
        values[valuesById[802] = "MsgShopListResp"] = 802;
        values[valuesById[803] = "MsgShopBuyReq"] = 803;
        values[valuesById[804] = "MsgShopBuyResp"] = 804;
        values[valuesById[850] = "MsgShopShelfPush"] = 850;
        values[valuesById[901] = "MsgGomokuReplayListReq"] = 901;
        values[valuesById[902] = "MsgGomokuReplayListResp"] = 902;
        values[valuesById[903] = "MsgGomokuReplayPlayReq"] = 903;
        values[valuesById[904] = "MsgGomokuReplayPlayResp"] = 904;
        return values;
    })();

    proto.GomokuMatchStartReq = (function() {

        /**
         * Properties of a GomokuMatchStartReq.
         * @memberof proto
         * @interface IGomokuMatchStartReq
         */

        /**
         * Constructs a new GomokuMatchStartReq.
         * @memberof proto
         * @classdesc Represents a GomokuMatchStartReq.
         * @implements IGomokuMatchStartReq
         * @constructor
         * @param {proto.IGomokuMatchStartReq=} [properties] Properties to set
         */
        function GomokuMatchStartReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new GomokuMatchStartReq instance using the specified properties.
         * @function create
         * @memberof proto.GomokuMatchStartReq
         * @static
         * @param {proto.IGomokuMatchStartReq=} [properties] Properties to set
         * @returns {proto.GomokuMatchStartReq} GomokuMatchStartReq instance
         */
        GomokuMatchStartReq.create = function create(properties) {
            return new GomokuMatchStartReq(properties);
        };

        /**
         * Encodes the specified GomokuMatchStartReq message. Does not implicitly {@link proto.GomokuMatchStartReq.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuMatchStartReq
         * @static
         * @param {proto.IGomokuMatchStartReq} message GomokuMatchStartReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMatchStartReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            return writer;
        };

        /**
         * Encodes the specified GomokuMatchStartReq message, length delimited. Does not implicitly {@link proto.GomokuMatchStartReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuMatchStartReq
         * @static
         * @param {proto.IGomokuMatchStartReq} message GomokuMatchStartReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMatchStartReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuMatchStartReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuMatchStartReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuMatchStartReq} GomokuMatchStartReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMatchStartReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuMatchStartReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuMatchStartReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuMatchStartReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuMatchStartReq} GomokuMatchStartReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMatchStartReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuMatchStartReq message.
         * @function verify
         * @memberof proto.GomokuMatchStartReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuMatchStartReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            return null;
        };

        /**
         * Creates a GomokuMatchStartReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuMatchStartReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuMatchStartReq} GomokuMatchStartReq
         */
        GomokuMatchStartReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuMatchStartReq)
                return object;
            return new $root.proto.GomokuMatchStartReq();
        };

        /**
         * Creates a plain object from a GomokuMatchStartReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuMatchStartReq
         * @static
         * @param {proto.GomokuMatchStartReq} message GomokuMatchStartReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuMatchStartReq.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this GomokuMatchStartReq to JSON.
         * @function toJSON
         * @memberof proto.GomokuMatchStartReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuMatchStartReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuMatchStartReq
         * @function getTypeUrl
         * @memberof proto.GomokuMatchStartReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuMatchStartReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuMatchStartReq";
        };

        return GomokuMatchStartReq;
    })();

    proto.GomokuMatchStartResp = (function() {

        /**
         * Properties of a GomokuMatchStartResp.
         * @memberof proto
         * @interface IGomokuMatchStartResp
         * @property {proto.ErrorCode|null} [code] GomokuMatchStartResp code
         * @property {number|Long|null} [remainBeans] GomokuMatchStartResp remainBeans
         * @property {number|null} [queueSize] GomokuMatchStartResp queueSize
         */

        /**
         * Constructs a new GomokuMatchStartResp.
         * @memberof proto
         * @classdesc Represents a GomokuMatchStartResp.
         * @implements IGomokuMatchStartResp
         * @constructor
         * @param {proto.IGomokuMatchStartResp=} [properties] Properties to set
         */
        function GomokuMatchStartResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuMatchStartResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.GomokuMatchStartResp
         * @instance
         */
        GomokuMatchStartResp.prototype.code = 0;

        /**
         * GomokuMatchStartResp remainBeans.
         * @member {number|Long} remainBeans
         * @memberof proto.GomokuMatchStartResp
         * @instance
         */
        GomokuMatchStartResp.prototype.remainBeans = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuMatchStartResp queueSize.
         * @member {number} queueSize
         * @memberof proto.GomokuMatchStartResp
         * @instance
         */
        GomokuMatchStartResp.prototype.queueSize = 0;

        /**
         * Creates a new GomokuMatchStartResp instance using the specified properties.
         * @function create
         * @memberof proto.GomokuMatchStartResp
         * @static
         * @param {proto.IGomokuMatchStartResp=} [properties] Properties to set
         * @returns {proto.GomokuMatchStartResp} GomokuMatchStartResp instance
         */
        GomokuMatchStartResp.create = function create(properties) {
            return new GomokuMatchStartResp(properties);
        };

        /**
         * Encodes the specified GomokuMatchStartResp message. Does not implicitly {@link proto.GomokuMatchStartResp.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuMatchStartResp
         * @static
         * @param {proto.IGomokuMatchStartResp} message GomokuMatchStartResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMatchStartResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.remainBeans != null && Object.hasOwnProperty.call(message, "remainBeans"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.remainBeans);
            if (message.queueSize != null && Object.hasOwnProperty.call(message, "queueSize"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.queueSize);
            return writer;
        };

        /**
         * Encodes the specified GomokuMatchStartResp message, length delimited. Does not implicitly {@link proto.GomokuMatchStartResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuMatchStartResp
         * @static
         * @param {proto.IGomokuMatchStartResp} message GomokuMatchStartResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMatchStartResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuMatchStartResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuMatchStartResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuMatchStartResp} GomokuMatchStartResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMatchStartResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuMatchStartResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.remainBeans = reader.int64();
                        break;
                    }
                case 3: {
                        message.queueSize = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuMatchStartResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuMatchStartResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuMatchStartResp} GomokuMatchStartResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMatchStartResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuMatchStartResp message.
         * @function verify
         * @memberof proto.GomokuMatchStartResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuMatchStartResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 100:
                case 101:
                case 102:
                case 200:
                case 201:
                case 202:
                case 203:
                case 300:
                case 301:
                case 302:
                case 303:
                case 304:
                case 305:
                case 306:
                case 400:
                case 401:
                case 403:
                case 800:
                case 801:
                case 900:
                    break;
                }
            if (message.remainBeans != null && Object.hasOwnProperty.call(message, "remainBeans"))
                if (!$util.isInteger(message.remainBeans) && !(message.remainBeans && $util.isInteger(message.remainBeans.low) && $util.isInteger(message.remainBeans.high)))
                    return "remainBeans: integer|Long expected";
            if (message.queueSize != null && Object.hasOwnProperty.call(message, "queueSize"))
                if (!$util.isInteger(message.queueSize))
                    return "queueSize: integer expected";
            return null;
        };

        /**
         * Creates a GomokuMatchStartResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuMatchStartResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuMatchStartResp} GomokuMatchStartResp
         */
        GomokuMatchStartResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuMatchStartResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuMatchStartResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuMatchStartResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrUnknown":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServerBusy":
            case 4:
                message.code = 4;
                break;
            case "LoginAlreadyLogin":
            case 100:
                message.code = 100;
                break;
            case "LoginInvalidAccount":
            case 101:
                message.code = 101;
                break;
            case "LoginSectorNotFound":
            case 102:
                message.code = 102;
                break;
            case "BeanNotEnough":
            case 200:
                message.code = 200;
                break;
            case "MatchAlreadyInQueue":
            case 201:
                message.code = 201;
                break;
            case "MatchNotInQueue":
            case 202:
                message.code = 202;
                break;
            case "MatchAlreadyInRoom":
            case 203:
                message.code = 203;
                break;
            case "GomokuRoomNotFound":
            case 300:
                message.code = 300;
                break;
            case "GomokuNotYourTurn":
            case 301:
                message.code = 301;
                break;
            case "GomokuCellOccupied":
            case 302:
                message.code = 302;
                break;
            case "GomokuOutOfBounds":
            case 303:
                message.code = 303;
                break;
            case "GomokuAlreadyFinished":
            case 304:
                message.code = 304;
                break;
            case "GomokuDrawAlreadyPending":
            case 305:
                message.code = 305;
                break;
            case "GomokuDrawNoPending":
            case 306:
                message.code = 306;
                break;
            case "ChatEmptyContent":
            case 400:
                message.code = 400;
                break;
            case "ChatTooLong":
            case 401:
                message.code = 401;
                break;
            case "ChatNotInRoom":
            case 403:
                message.code = 403;
                break;
            case "ShopDailyLimit":
            case 800:
                message.code = 800;
                break;
            case "ShopOfferChanged":
            case 801:
                message.code = 801;
                break;
            case "GomokuReplayUnavailable":
            case 900:
                message.code = 900;
                break;
            }
            if (object.remainBeans != null)
                if ($util.Long)
                    message.remainBeans = $util.Long.fromValue(object.remainBeans, false);
                else if (typeof object.remainBeans === "string")
                    message.remainBeans = parseInt(object.remainBeans, 10);
                else if (typeof object.remainBeans === "number")
                    message.remainBeans = object.remainBeans;
                else if (typeof object.remainBeans === "object")
                    message.remainBeans = new $util.LongBits(object.remainBeans.low >>> 0, object.remainBeans.high >>> 0).toNumber();
            if (object.queueSize != null)
                message.queueSize = object.queueSize | 0;
            return message;
        };

        /**
         * Creates a plain object from a GomokuMatchStartResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuMatchStartResp
         * @static
         * @param {proto.GomokuMatchStartResp} message GomokuMatchStartResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuMatchStartResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.code = options.enums === String ? "ErrOk" : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.remainBeans = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.remainBeans = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.queueSize = 0;
            }
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            if (message.remainBeans != null && Object.hasOwnProperty.call(message, "remainBeans"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.remainBeans = typeof message.remainBeans === "number" ? BigInt(message.remainBeans) : $util.Long.fromBits(message.remainBeans.low >>> 0, message.remainBeans.high >>> 0, false).toBigInt();
                else if (typeof message.remainBeans === "number")
                    object.remainBeans = options.longs === String ? String(message.remainBeans) : message.remainBeans;
                else
                    object.remainBeans = options.longs === String ? $util.Long.prototype.toString.call(message.remainBeans) : options.longs === Number ? new $util.LongBits(message.remainBeans.low >>> 0, message.remainBeans.high >>> 0).toNumber() : message.remainBeans;
            if (message.queueSize != null && Object.hasOwnProperty.call(message, "queueSize"))
                object.queueSize = message.queueSize;
            return object;
        };

        /**
         * Converts this GomokuMatchStartResp to JSON.
         * @function toJSON
         * @memberof proto.GomokuMatchStartResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuMatchStartResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuMatchStartResp
         * @function getTypeUrl
         * @memberof proto.GomokuMatchStartResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuMatchStartResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuMatchStartResp";
        };

        return GomokuMatchStartResp;
    })();

    proto.GomokuMatchCancelReq = (function() {

        /**
         * Properties of a GomokuMatchCancelReq.
         * @memberof proto
         * @interface IGomokuMatchCancelReq
         */

        /**
         * Constructs a new GomokuMatchCancelReq.
         * @memberof proto
         * @classdesc Represents a GomokuMatchCancelReq.
         * @implements IGomokuMatchCancelReq
         * @constructor
         * @param {proto.IGomokuMatchCancelReq=} [properties] Properties to set
         */
        function GomokuMatchCancelReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new GomokuMatchCancelReq instance using the specified properties.
         * @function create
         * @memberof proto.GomokuMatchCancelReq
         * @static
         * @param {proto.IGomokuMatchCancelReq=} [properties] Properties to set
         * @returns {proto.GomokuMatchCancelReq} GomokuMatchCancelReq instance
         */
        GomokuMatchCancelReq.create = function create(properties) {
            return new GomokuMatchCancelReq(properties);
        };

        /**
         * Encodes the specified GomokuMatchCancelReq message. Does not implicitly {@link proto.GomokuMatchCancelReq.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuMatchCancelReq
         * @static
         * @param {proto.IGomokuMatchCancelReq} message GomokuMatchCancelReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMatchCancelReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            return writer;
        };

        /**
         * Encodes the specified GomokuMatchCancelReq message, length delimited. Does not implicitly {@link proto.GomokuMatchCancelReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuMatchCancelReq
         * @static
         * @param {proto.IGomokuMatchCancelReq} message GomokuMatchCancelReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMatchCancelReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuMatchCancelReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuMatchCancelReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuMatchCancelReq} GomokuMatchCancelReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMatchCancelReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuMatchCancelReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuMatchCancelReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuMatchCancelReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuMatchCancelReq} GomokuMatchCancelReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMatchCancelReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuMatchCancelReq message.
         * @function verify
         * @memberof proto.GomokuMatchCancelReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuMatchCancelReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            return null;
        };

        /**
         * Creates a GomokuMatchCancelReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuMatchCancelReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuMatchCancelReq} GomokuMatchCancelReq
         */
        GomokuMatchCancelReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuMatchCancelReq)
                return object;
            return new $root.proto.GomokuMatchCancelReq();
        };

        /**
         * Creates a plain object from a GomokuMatchCancelReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuMatchCancelReq
         * @static
         * @param {proto.GomokuMatchCancelReq} message GomokuMatchCancelReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuMatchCancelReq.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this GomokuMatchCancelReq to JSON.
         * @function toJSON
         * @memberof proto.GomokuMatchCancelReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuMatchCancelReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuMatchCancelReq
         * @function getTypeUrl
         * @memberof proto.GomokuMatchCancelReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuMatchCancelReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuMatchCancelReq";
        };

        return GomokuMatchCancelReq;
    })();

    proto.GomokuMatchCancelResp = (function() {

        /**
         * Properties of a GomokuMatchCancelResp.
         * @memberof proto
         * @interface IGomokuMatchCancelResp
         * @property {proto.ErrorCode|null} [code] GomokuMatchCancelResp code
         * @property {number|Long|null} [remainBeans] GomokuMatchCancelResp remainBeans
         */

        /**
         * Constructs a new GomokuMatchCancelResp.
         * @memberof proto
         * @classdesc Represents a GomokuMatchCancelResp.
         * @implements IGomokuMatchCancelResp
         * @constructor
         * @param {proto.IGomokuMatchCancelResp=} [properties] Properties to set
         */
        function GomokuMatchCancelResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuMatchCancelResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.GomokuMatchCancelResp
         * @instance
         */
        GomokuMatchCancelResp.prototype.code = 0;

        /**
         * GomokuMatchCancelResp remainBeans.
         * @member {number|Long} remainBeans
         * @memberof proto.GomokuMatchCancelResp
         * @instance
         */
        GomokuMatchCancelResp.prototype.remainBeans = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new GomokuMatchCancelResp instance using the specified properties.
         * @function create
         * @memberof proto.GomokuMatchCancelResp
         * @static
         * @param {proto.IGomokuMatchCancelResp=} [properties] Properties to set
         * @returns {proto.GomokuMatchCancelResp} GomokuMatchCancelResp instance
         */
        GomokuMatchCancelResp.create = function create(properties) {
            return new GomokuMatchCancelResp(properties);
        };

        /**
         * Encodes the specified GomokuMatchCancelResp message. Does not implicitly {@link proto.GomokuMatchCancelResp.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuMatchCancelResp
         * @static
         * @param {proto.IGomokuMatchCancelResp} message GomokuMatchCancelResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMatchCancelResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.remainBeans != null && Object.hasOwnProperty.call(message, "remainBeans"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.remainBeans);
            return writer;
        };

        /**
         * Encodes the specified GomokuMatchCancelResp message, length delimited. Does not implicitly {@link proto.GomokuMatchCancelResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuMatchCancelResp
         * @static
         * @param {proto.IGomokuMatchCancelResp} message GomokuMatchCancelResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMatchCancelResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuMatchCancelResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuMatchCancelResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuMatchCancelResp} GomokuMatchCancelResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMatchCancelResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuMatchCancelResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.remainBeans = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuMatchCancelResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuMatchCancelResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuMatchCancelResp} GomokuMatchCancelResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMatchCancelResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuMatchCancelResp message.
         * @function verify
         * @memberof proto.GomokuMatchCancelResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuMatchCancelResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 100:
                case 101:
                case 102:
                case 200:
                case 201:
                case 202:
                case 203:
                case 300:
                case 301:
                case 302:
                case 303:
                case 304:
                case 305:
                case 306:
                case 400:
                case 401:
                case 403:
                case 800:
                case 801:
                case 900:
                    break;
                }
            if (message.remainBeans != null && Object.hasOwnProperty.call(message, "remainBeans"))
                if (!$util.isInteger(message.remainBeans) && !(message.remainBeans && $util.isInteger(message.remainBeans.low) && $util.isInteger(message.remainBeans.high)))
                    return "remainBeans: integer|Long expected";
            return null;
        };

        /**
         * Creates a GomokuMatchCancelResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuMatchCancelResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuMatchCancelResp} GomokuMatchCancelResp
         */
        GomokuMatchCancelResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuMatchCancelResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuMatchCancelResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuMatchCancelResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrUnknown":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServerBusy":
            case 4:
                message.code = 4;
                break;
            case "LoginAlreadyLogin":
            case 100:
                message.code = 100;
                break;
            case "LoginInvalidAccount":
            case 101:
                message.code = 101;
                break;
            case "LoginSectorNotFound":
            case 102:
                message.code = 102;
                break;
            case "BeanNotEnough":
            case 200:
                message.code = 200;
                break;
            case "MatchAlreadyInQueue":
            case 201:
                message.code = 201;
                break;
            case "MatchNotInQueue":
            case 202:
                message.code = 202;
                break;
            case "MatchAlreadyInRoom":
            case 203:
                message.code = 203;
                break;
            case "GomokuRoomNotFound":
            case 300:
                message.code = 300;
                break;
            case "GomokuNotYourTurn":
            case 301:
                message.code = 301;
                break;
            case "GomokuCellOccupied":
            case 302:
                message.code = 302;
                break;
            case "GomokuOutOfBounds":
            case 303:
                message.code = 303;
                break;
            case "GomokuAlreadyFinished":
            case 304:
                message.code = 304;
                break;
            case "GomokuDrawAlreadyPending":
            case 305:
                message.code = 305;
                break;
            case "GomokuDrawNoPending":
            case 306:
                message.code = 306;
                break;
            case "ChatEmptyContent":
            case 400:
                message.code = 400;
                break;
            case "ChatTooLong":
            case 401:
                message.code = 401;
                break;
            case "ChatNotInRoom":
            case 403:
                message.code = 403;
                break;
            case "ShopDailyLimit":
            case 800:
                message.code = 800;
                break;
            case "ShopOfferChanged":
            case 801:
                message.code = 801;
                break;
            case "GomokuReplayUnavailable":
            case 900:
                message.code = 900;
                break;
            }
            if (object.remainBeans != null)
                if ($util.Long)
                    message.remainBeans = $util.Long.fromValue(object.remainBeans, false);
                else if (typeof object.remainBeans === "string")
                    message.remainBeans = parseInt(object.remainBeans, 10);
                else if (typeof object.remainBeans === "number")
                    message.remainBeans = object.remainBeans;
                else if (typeof object.remainBeans === "object")
                    message.remainBeans = new $util.LongBits(object.remainBeans.low >>> 0, object.remainBeans.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a GomokuMatchCancelResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuMatchCancelResp
         * @static
         * @param {proto.GomokuMatchCancelResp} message GomokuMatchCancelResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuMatchCancelResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.code = options.enums === String ? "ErrOk" : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.remainBeans = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.remainBeans = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            if (message.remainBeans != null && Object.hasOwnProperty.call(message, "remainBeans"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.remainBeans = typeof message.remainBeans === "number" ? BigInt(message.remainBeans) : $util.Long.fromBits(message.remainBeans.low >>> 0, message.remainBeans.high >>> 0, false).toBigInt();
                else if (typeof message.remainBeans === "number")
                    object.remainBeans = options.longs === String ? String(message.remainBeans) : message.remainBeans;
                else
                    object.remainBeans = options.longs === String ? $util.Long.prototype.toString.call(message.remainBeans) : options.longs === Number ? new $util.LongBits(message.remainBeans.low >>> 0, message.remainBeans.high >>> 0).toNumber() : message.remainBeans;
            return object;
        };

        /**
         * Converts this GomokuMatchCancelResp to JSON.
         * @function toJSON
         * @memberof proto.GomokuMatchCancelResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuMatchCancelResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuMatchCancelResp
         * @function getTypeUrl
         * @memberof proto.GomokuMatchCancelResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuMatchCancelResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuMatchCancelResp";
        };

        return GomokuMatchCancelResp;
    })();

    proto.GomokuMoveReq = (function() {

        /**
         * Properties of a GomokuMoveReq.
         * @memberof proto
         * @interface IGomokuMoveReq
         * @property {number|null} [x] GomokuMoveReq x
         * @property {number|null} [y] GomokuMoveReq y
         */

        /**
         * Constructs a new GomokuMoveReq.
         * @memberof proto
         * @classdesc Represents a GomokuMoveReq.
         * @implements IGomokuMoveReq
         * @constructor
         * @param {proto.IGomokuMoveReq=} [properties] Properties to set
         */
        function GomokuMoveReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuMoveReq x.
         * @member {number} x
         * @memberof proto.GomokuMoveReq
         * @instance
         */
        GomokuMoveReq.prototype.x = 0;

        /**
         * GomokuMoveReq y.
         * @member {number} y
         * @memberof proto.GomokuMoveReq
         * @instance
         */
        GomokuMoveReq.prototype.y = 0;

        /**
         * Creates a new GomokuMoveReq instance using the specified properties.
         * @function create
         * @memberof proto.GomokuMoveReq
         * @static
         * @param {proto.IGomokuMoveReq=} [properties] Properties to set
         * @returns {proto.GomokuMoveReq} GomokuMoveReq instance
         */
        GomokuMoveReq.create = function create(properties) {
            return new GomokuMoveReq(properties);
        };

        /**
         * Encodes the specified GomokuMoveReq message. Does not implicitly {@link proto.GomokuMoveReq.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuMoveReq
         * @static
         * @param {proto.IGomokuMoveReq} message GomokuMoveReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMoveReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.x);
            if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.y);
            return writer;
        };

        /**
         * Encodes the specified GomokuMoveReq message, length delimited. Does not implicitly {@link proto.GomokuMoveReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuMoveReq
         * @static
         * @param {proto.IGomokuMoveReq} message GomokuMoveReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMoveReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuMoveReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuMoveReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuMoveReq} GomokuMoveReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMoveReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuMoveReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.x = reader.int32();
                        break;
                    }
                case 2: {
                        message.y = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuMoveReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuMoveReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuMoveReq} GomokuMoveReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMoveReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuMoveReq message.
         * @function verify
         * @memberof proto.GomokuMoveReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuMoveReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                if (!$util.isInteger(message.x))
                    return "x: integer expected";
            if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                if (!$util.isInteger(message.y))
                    return "y: integer expected";
            return null;
        };

        /**
         * Creates a GomokuMoveReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuMoveReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuMoveReq} GomokuMoveReq
         */
        GomokuMoveReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuMoveReq)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuMoveReq: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuMoveReq();
            if (object.x != null)
                message.x = object.x | 0;
            if (object.y != null)
                message.y = object.y | 0;
            return message;
        };

        /**
         * Creates a plain object from a GomokuMoveReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuMoveReq
         * @static
         * @param {proto.GomokuMoveReq} message GomokuMoveReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuMoveReq.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.x = 0;
                object.y = 0;
            }
            if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                object.x = message.x;
            if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                object.y = message.y;
            return object;
        };

        /**
         * Converts this GomokuMoveReq to JSON.
         * @function toJSON
         * @memberof proto.GomokuMoveReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuMoveReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuMoveReq
         * @function getTypeUrl
         * @memberof proto.GomokuMoveReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuMoveReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuMoveReq";
        };

        return GomokuMoveReq;
    })();

    proto.GomokuMoveResp = (function() {

        /**
         * Properties of a GomokuMoveResp.
         * @memberof proto
         * @interface IGomokuMoveResp
         * @property {proto.ErrorCode|null} [code] GomokuMoveResp code
         */

        /**
         * Constructs a new GomokuMoveResp.
         * @memberof proto
         * @classdesc Represents a GomokuMoveResp.
         * @implements IGomokuMoveResp
         * @constructor
         * @param {proto.IGomokuMoveResp=} [properties] Properties to set
         */
        function GomokuMoveResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuMoveResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.GomokuMoveResp
         * @instance
         */
        GomokuMoveResp.prototype.code = 0;

        /**
         * Creates a new GomokuMoveResp instance using the specified properties.
         * @function create
         * @memberof proto.GomokuMoveResp
         * @static
         * @param {proto.IGomokuMoveResp=} [properties] Properties to set
         * @returns {proto.GomokuMoveResp} GomokuMoveResp instance
         */
        GomokuMoveResp.create = function create(properties) {
            return new GomokuMoveResp(properties);
        };

        /**
         * Encodes the specified GomokuMoveResp message. Does not implicitly {@link proto.GomokuMoveResp.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuMoveResp
         * @static
         * @param {proto.IGomokuMoveResp} message GomokuMoveResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMoveResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            return writer;
        };

        /**
         * Encodes the specified GomokuMoveResp message, length delimited. Does not implicitly {@link proto.GomokuMoveResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuMoveResp
         * @static
         * @param {proto.IGomokuMoveResp} message GomokuMoveResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMoveResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuMoveResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuMoveResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuMoveResp} GomokuMoveResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMoveResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuMoveResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuMoveResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuMoveResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuMoveResp} GomokuMoveResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMoveResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuMoveResp message.
         * @function verify
         * @memberof proto.GomokuMoveResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuMoveResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 100:
                case 101:
                case 102:
                case 200:
                case 201:
                case 202:
                case 203:
                case 300:
                case 301:
                case 302:
                case 303:
                case 304:
                case 305:
                case 306:
                case 400:
                case 401:
                case 403:
                case 800:
                case 801:
                case 900:
                    break;
                }
            return null;
        };

        /**
         * Creates a GomokuMoveResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuMoveResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuMoveResp} GomokuMoveResp
         */
        GomokuMoveResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuMoveResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuMoveResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuMoveResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrUnknown":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServerBusy":
            case 4:
                message.code = 4;
                break;
            case "LoginAlreadyLogin":
            case 100:
                message.code = 100;
                break;
            case "LoginInvalidAccount":
            case 101:
                message.code = 101;
                break;
            case "LoginSectorNotFound":
            case 102:
                message.code = 102;
                break;
            case "BeanNotEnough":
            case 200:
                message.code = 200;
                break;
            case "MatchAlreadyInQueue":
            case 201:
                message.code = 201;
                break;
            case "MatchNotInQueue":
            case 202:
                message.code = 202;
                break;
            case "MatchAlreadyInRoom":
            case 203:
                message.code = 203;
                break;
            case "GomokuRoomNotFound":
            case 300:
                message.code = 300;
                break;
            case "GomokuNotYourTurn":
            case 301:
                message.code = 301;
                break;
            case "GomokuCellOccupied":
            case 302:
                message.code = 302;
                break;
            case "GomokuOutOfBounds":
            case 303:
                message.code = 303;
                break;
            case "GomokuAlreadyFinished":
            case 304:
                message.code = 304;
                break;
            case "GomokuDrawAlreadyPending":
            case 305:
                message.code = 305;
                break;
            case "GomokuDrawNoPending":
            case 306:
                message.code = 306;
                break;
            case "ChatEmptyContent":
            case 400:
                message.code = 400;
                break;
            case "ChatTooLong":
            case 401:
                message.code = 401;
                break;
            case "ChatNotInRoom":
            case 403:
                message.code = 403;
                break;
            case "ShopDailyLimit":
            case 800:
                message.code = 800;
                break;
            case "ShopOfferChanged":
            case 801:
                message.code = 801;
                break;
            case "GomokuReplayUnavailable":
            case 900:
                message.code = 900;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a GomokuMoveResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuMoveResp
         * @static
         * @param {proto.GomokuMoveResp} message GomokuMoveResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuMoveResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.code = options.enums === String ? "ErrOk" : 0;
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            return object;
        };

        /**
         * Converts this GomokuMoveResp to JSON.
         * @function toJSON
         * @memberof proto.GomokuMoveResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuMoveResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuMoveResp
         * @function getTypeUrl
         * @memberof proto.GomokuMoveResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuMoveResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuMoveResp";
        };

        return GomokuMoveResp;
    })();

    proto.GomokuResignReq = (function() {

        /**
         * Properties of a GomokuResignReq.
         * @memberof proto
         * @interface IGomokuResignReq
         */

        /**
         * Constructs a new GomokuResignReq.
         * @memberof proto
         * @classdesc Represents a GomokuResignReq.
         * @implements IGomokuResignReq
         * @constructor
         * @param {proto.IGomokuResignReq=} [properties] Properties to set
         */
        function GomokuResignReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new GomokuResignReq instance using the specified properties.
         * @function create
         * @memberof proto.GomokuResignReq
         * @static
         * @param {proto.IGomokuResignReq=} [properties] Properties to set
         * @returns {proto.GomokuResignReq} GomokuResignReq instance
         */
        GomokuResignReq.create = function create(properties) {
            return new GomokuResignReq(properties);
        };

        /**
         * Encodes the specified GomokuResignReq message. Does not implicitly {@link proto.GomokuResignReq.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuResignReq
         * @static
         * @param {proto.IGomokuResignReq} message GomokuResignReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuResignReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            return writer;
        };

        /**
         * Encodes the specified GomokuResignReq message, length delimited. Does not implicitly {@link proto.GomokuResignReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuResignReq
         * @static
         * @param {proto.IGomokuResignReq} message GomokuResignReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuResignReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuResignReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuResignReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuResignReq} GomokuResignReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuResignReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuResignReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuResignReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuResignReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuResignReq} GomokuResignReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuResignReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuResignReq message.
         * @function verify
         * @memberof proto.GomokuResignReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuResignReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            return null;
        };

        /**
         * Creates a GomokuResignReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuResignReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuResignReq} GomokuResignReq
         */
        GomokuResignReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuResignReq)
                return object;
            return new $root.proto.GomokuResignReq();
        };

        /**
         * Creates a plain object from a GomokuResignReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuResignReq
         * @static
         * @param {proto.GomokuResignReq} message GomokuResignReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuResignReq.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this GomokuResignReq to JSON.
         * @function toJSON
         * @memberof proto.GomokuResignReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuResignReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuResignReq
         * @function getTypeUrl
         * @memberof proto.GomokuResignReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuResignReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuResignReq";
        };

        return GomokuResignReq;
    })();

    proto.GomokuResignResp = (function() {

        /**
         * Properties of a GomokuResignResp.
         * @memberof proto
         * @interface IGomokuResignResp
         * @property {proto.ErrorCode|null} [code] GomokuResignResp code
         */

        /**
         * Constructs a new GomokuResignResp.
         * @memberof proto
         * @classdesc Represents a GomokuResignResp.
         * @implements IGomokuResignResp
         * @constructor
         * @param {proto.IGomokuResignResp=} [properties] Properties to set
         */
        function GomokuResignResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuResignResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.GomokuResignResp
         * @instance
         */
        GomokuResignResp.prototype.code = 0;

        /**
         * Creates a new GomokuResignResp instance using the specified properties.
         * @function create
         * @memberof proto.GomokuResignResp
         * @static
         * @param {proto.IGomokuResignResp=} [properties] Properties to set
         * @returns {proto.GomokuResignResp} GomokuResignResp instance
         */
        GomokuResignResp.create = function create(properties) {
            return new GomokuResignResp(properties);
        };

        /**
         * Encodes the specified GomokuResignResp message. Does not implicitly {@link proto.GomokuResignResp.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuResignResp
         * @static
         * @param {proto.IGomokuResignResp} message GomokuResignResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuResignResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            return writer;
        };

        /**
         * Encodes the specified GomokuResignResp message, length delimited. Does not implicitly {@link proto.GomokuResignResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuResignResp
         * @static
         * @param {proto.IGomokuResignResp} message GomokuResignResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuResignResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuResignResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuResignResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuResignResp} GomokuResignResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuResignResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuResignResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuResignResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuResignResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuResignResp} GomokuResignResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuResignResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuResignResp message.
         * @function verify
         * @memberof proto.GomokuResignResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuResignResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 100:
                case 101:
                case 102:
                case 200:
                case 201:
                case 202:
                case 203:
                case 300:
                case 301:
                case 302:
                case 303:
                case 304:
                case 305:
                case 306:
                case 400:
                case 401:
                case 403:
                case 800:
                case 801:
                case 900:
                    break;
                }
            return null;
        };

        /**
         * Creates a GomokuResignResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuResignResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuResignResp} GomokuResignResp
         */
        GomokuResignResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuResignResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuResignResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuResignResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrUnknown":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServerBusy":
            case 4:
                message.code = 4;
                break;
            case "LoginAlreadyLogin":
            case 100:
                message.code = 100;
                break;
            case "LoginInvalidAccount":
            case 101:
                message.code = 101;
                break;
            case "LoginSectorNotFound":
            case 102:
                message.code = 102;
                break;
            case "BeanNotEnough":
            case 200:
                message.code = 200;
                break;
            case "MatchAlreadyInQueue":
            case 201:
                message.code = 201;
                break;
            case "MatchNotInQueue":
            case 202:
                message.code = 202;
                break;
            case "MatchAlreadyInRoom":
            case 203:
                message.code = 203;
                break;
            case "GomokuRoomNotFound":
            case 300:
                message.code = 300;
                break;
            case "GomokuNotYourTurn":
            case 301:
                message.code = 301;
                break;
            case "GomokuCellOccupied":
            case 302:
                message.code = 302;
                break;
            case "GomokuOutOfBounds":
            case 303:
                message.code = 303;
                break;
            case "GomokuAlreadyFinished":
            case 304:
                message.code = 304;
                break;
            case "GomokuDrawAlreadyPending":
            case 305:
                message.code = 305;
                break;
            case "GomokuDrawNoPending":
            case 306:
                message.code = 306;
                break;
            case "ChatEmptyContent":
            case 400:
                message.code = 400;
                break;
            case "ChatTooLong":
            case 401:
                message.code = 401;
                break;
            case "ChatNotInRoom":
            case 403:
                message.code = 403;
                break;
            case "ShopDailyLimit":
            case 800:
                message.code = 800;
                break;
            case "ShopOfferChanged":
            case 801:
                message.code = 801;
                break;
            case "GomokuReplayUnavailable":
            case 900:
                message.code = 900;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a GomokuResignResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuResignResp
         * @static
         * @param {proto.GomokuResignResp} message GomokuResignResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuResignResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.code = options.enums === String ? "ErrOk" : 0;
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            return object;
        };

        /**
         * Converts this GomokuResignResp to JSON.
         * @function toJSON
         * @memberof proto.GomokuResignResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuResignResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuResignResp
         * @function getTypeUrl
         * @memberof proto.GomokuResignResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuResignResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuResignResp";
        };

        return GomokuResignResp;
    })();

    proto.GomokuDrawOfferReq = (function() {

        /**
         * Properties of a GomokuDrawOfferReq.
         * @memberof proto
         * @interface IGomokuDrawOfferReq
         */

        /**
         * Constructs a new GomokuDrawOfferReq.
         * @memberof proto
         * @classdesc Represents a GomokuDrawOfferReq.
         * @implements IGomokuDrawOfferReq
         * @constructor
         * @param {proto.IGomokuDrawOfferReq=} [properties] Properties to set
         */
        function GomokuDrawOfferReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new GomokuDrawOfferReq instance using the specified properties.
         * @function create
         * @memberof proto.GomokuDrawOfferReq
         * @static
         * @param {proto.IGomokuDrawOfferReq=} [properties] Properties to set
         * @returns {proto.GomokuDrawOfferReq} GomokuDrawOfferReq instance
         */
        GomokuDrawOfferReq.create = function create(properties) {
            return new GomokuDrawOfferReq(properties);
        };

        /**
         * Encodes the specified GomokuDrawOfferReq message. Does not implicitly {@link proto.GomokuDrawOfferReq.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuDrawOfferReq
         * @static
         * @param {proto.IGomokuDrawOfferReq} message GomokuDrawOfferReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuDrawOfferReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            return writer;
        };

        /**
         * Encodes the specified GomokuDrawOfferReq message, length delimited. Does not implicitly {@link proto.GomokuDrawOfferReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuDrawOfferReq
         * @static
         * @param {proto.IGomokuDrawOfferReq} message GomokuDrawOfferReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuDrawOfferReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuDrawOfferReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuDrawOfferReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuDrawOfferReq} GomokuDrawOfferReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuDrawOfferReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuDrawOfferReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuDrawOfferReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuDrawOfferReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuDrawOfferReq} GomokuDrawOfferReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuDrawOfferReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuDrawOfferReq message.
         * @function verify
         * @memberof proto.GomokuDrawOfferReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuDrawOfferReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            return null;
        };

        /**
         * Creates a GomokuDrawOfferReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuDrawOfferReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuDrawOfferReq} GomokuDrawOfferReq
         */
        GomokuDrawOfferReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuDrawOfferReq)
                return object;
            return new $root.proto.GomokuDrawOfferReq();
        };

        /**
         * Creates a plain object from a GomokuDrawOfferReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuDrawOfferReq
         * @static
         * @param {proto.GomokuDrawOfferReq} message GomokuDrawOfferReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuDrawOfferReq.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this GomokuDrawOfferReq to JSON.
         * @function toJSON
         * @memberof proto.GomokuDrawOfferReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuDrawOfferReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuDrawOfferReq
         * @function getTypeUrl
         * @memberof proto.GomokuDrawOfferReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuDrawOfferReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuDrawOfferReq";
        };

        return GomokuDrawOfferReq;
    })();

    proto.GomokuDrawOfferResp = (function() {

        /**
         * Properties of a GomokuDrawOfferResp.
         * @memberof proto
         * @interface IGomokuDrawOfferResp
         * @property {proto.ErrorCode|null} [code] GomokuDrawOfferResp code
         */

        /**
         * Constructs a new GomokuDrawOfferResp.
         * @memberof proto
         * @classdesc Represents a GomokuDrawOfferResp.
         * @implements IGomokuDrawOfferResp
         * @constructor
         * @param {proto.IGomokuDrawOfferResp=} [properties] Properties to set
         */
        function GomokuDrawOfferResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuDrawOfferResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.GomokuDrawOfferResp
         * @instance
         */
        GomokuDrawOfferResp.prototype.code = 0;

        /**
         * Creates a new GomokuDrawOfferResp instance using the specified properties.
         * @function create
         * @memberof proto.GomokuDrawOfferResp
         * @static
         * @param {proto.IGomokuDrawOfferResp=} [properties] Properties to set
         * @returns {proto.GomokuDrawOfferResp} GomokuDrawOfferResp instance
         */
        GomokuDrawOfferResp.create = function create(properties) {
            return new GomokuDrawOfferResp(properties);
        };

        /**
         * Encodes the specified GomokuDrawOfferResp message. Does not implicitly {@link proto.GomokuDrawOfferResp.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuDrawOfferResp
         * @static
         * @param {proto.IGomokuDrawOfferResp} message GomokuDrawOfferResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuDrawOfferResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            return writer;
        };

        /**
         * Encodes the specified GomokuDrawOfferResp message, length delimited. Does not implicitly {@link proto.GomokuDrawOfferResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuDrawOfferResp
         * @static
         * @param {proto.IGomokuDrawOfferResp} message GomokuDrawOfferResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuDrawOfferResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuDrawOfferResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuDrawOfferResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuDrawOfferResp} GomokuDrawOfferResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuDrawOfferResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuDrawOfferResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuDrawOfferResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuDrawOfferResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuDrawOfferResp} GomokuDrawOfferResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuDrawOfferResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuDrawOfferResp message.
         * @function verify
         * @memberof proto.GomokuDrawOfferResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuDrawOfferResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 100:
                case 101:
                case 102:
                case 200:
                case 201:
                case 202:
                case 203:
                case 300:
                case 301:
                case 302:
                case 303:
                case 304:
                case 305:
                case 306:
                case 400:
                case 401:
                case 403:
                case 800:
                case 801:
                case 900:
                    break;
                }
            return null;
        };

        /**
         * Creates a GomokuDrawOfferResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuDrawOfferResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuDrawOfferResp} GomokuDrawOfferResp
         */
        GomokuDrawOfferResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuDrawOfferResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuDrawOfferResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuDrawOfferResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrUnknown":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServerBusy":
            case 4:
                message.code = 4;
                break;
            case "LoginAlreadyLogin":
            case 100:
                message.code = 100;
                break;
            case "LoginInvalidAccount":
            case 101:
                message.code = 101;
                break;
            case "LoginSectorNotFound":
            case 102:
                message.code = 102;
                break;
            case "BeanNotEnough":
            case 200:
                message.code = 200;
                break;
            case "MatchAlreadyInQueue":
            case 201:
                message.code = 201;
                break;
            case "MatchNotInQueue":
            case 202:
                message.code = 202;
                break;
            case "MatchAlreadyInRoom":
            case 203:
                message.code = 203;
                break;
            case "GomokuRoomNotFound":
            case 300:
                message.code = 300;
                break;
            case "GomokuNotYourTurn":
            case 301:
                message.code = 301;
                break;
            case "GomokuCellOccupied":
            case 302:
                message.code = 302;
                break;
            case "GomokuOutOfBounds":
            case 303:
                message.code = 303;
                break;
            case "GomokuAlreadyFinished":
            case 304:
                message.code = 304;
                break;
            case "GomokuDrawAlreadyPending":
            case 305:
                message.code = 305;
                break;
            case "GomokuDrawNoPending":
            case 306:
                message.code = 306;
                break;
            case "ChatEmptyContent":
            case 400:
                message.code = 400;
                break;
            case "ChatTooLong":
            case 401:
                message.code = 401;
                break;
            case "ChatNotInRoom":
            case 403:
                message.code = 403;
                break;
            case "ShopDailyLimit":
            case 800:
                message.code = 800;
                break;
            case "ShopOfferChanged":
            case 801:
                message.code = 801;
                break;
            case "GomokuReplayUnavailable":
            case 900:
                message.code = 900;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a GomokuDrawOfferResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuDrawOfferResp
         * @static
         * @param {proto.GomokuDrawOfferResp} message GomokuDrawOfferResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuDrawOfferResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.code = options.enums === String ? "ErrOk" : 0;
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            return object;
        };

        /**
         * Converts this GomokuDrawOfferResp to JSON.
         * @function toJSON
         * @memberof proto.GomokuDrawOfferResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuDrawOfferResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuDrawOfferResp
         * @function getTypeUrl
         * @memberof proto.GomokuDrawOfferResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuDrawOfferResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuDrawOfferResp";
        };

        return GomokuDrawOfferResp;
    })();

    proto.GomokuDrawRespondReq = (function() {

        /**
         * Properties of a GomokuDrawRespondReq.
         * @memberof proto
         * @interface IGomokuDrawRespondReq
         * @property {boolean|null} [accept] GomokuDrawRespondReq accept
         */

        /**
         * Constructs a new GomokuDrawRespondReq.
         * @memberof proto
         * @classdesc Represents a GomokuDrawRespondReq.
         * @implements IGomokuDrawRespondReq
         * @constructor
         * @param {proto.IGomokuDrawRespondReq=} [properties] Properties to set
         */
        function GomokuDrawRespondReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuDrawRespondReq accept.
         * @member {boolean} accept
         * @memberof proto.GomokuDrawRespondReq
         * @instance
         */
        GomokuDrawRespondReq.prototype.accept = false;

        /**
         * Creates a new GomokuDrawRespondReq instance using the specified properties.
         * @function create
         * @memberof proto.GomokuDrawRespondReq
         * @static
         * @param {proto.IGomokuDrawRespondReq=} [properties] Properties to set
         * @returns {proto.GomokuDrawRespondReq} GomokuDrawRespondReq instance
         */
        GomokuDrawRespondReq.create = function create(properties) {
            return new GomokuDrawRespondReq(properties);
        };

        /**
         * Encodes the specified GomokuDrawRespondReq message. Does not implicitly {@link proto.GomokuDrawRespondReq.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuDrawRespondReq
         * @static
         * @param {proto.IGomokuDrawRespondReq} message GomokuDrawRespondReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuDrawRespondReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.accept != null && Object.hasOwnProperty.call(message, "accept"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.accept);
            return writer;
        };

        /**
         * Encodes the specified GomokuDrawRespondReq message, length delimited. Does not implicitly {@link proto.GomokuDrawRespondReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuDrawRespondReq
         * @static
         * @param {proto.IGomokuDrawRespondReq} message GomokuDrawRespondReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuDrawRespondReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuDrawRespondReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuDrawRespondReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuDrawRespondReq} GomokuDrawRespondReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuDrawRespondReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuDrawRespondReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.accept = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuDrawRespondReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuDrawRespondReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuDrawRespondReq} GomokuDrawRespondReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuDrawRespondReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuDrawRespondReq message.
         * @function verify
         * @memberof proto.GomokuDrawRespondReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuDrawRespondReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.accept != null && Object.hasOwnProperty.call(message, "accept"))
                if (typeof message.accept !== "boolean")
                    return "accept: boolean expected";
            return null;
        };

        /**
         * Creates a GomokuDrawRespondReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuDrawRespondReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuDrawRespondReq} GomokuDrawRespondReq
         */
        GomokuDrawRespondReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuDrawRespondReq)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuDrawRespondReq: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuDrawRespondReq();
            if (object.accept != null)
                message.accept = Boolean(object.accept);
            return message;
        };

        /**
         * Creates a plain object from a GomokuDrawRespondReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuDrawRespondReq
         * @static
         * @param {proto.GomokuDrawRespondReq} message GomokuDrawRespondReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuDrawRespondReq.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.accept = false;
            if (message.accept != null && Object.hasOwnProperty.call(message, "accept"))
                object.accept = message.accept;
            return object;
        };

        /**
         * Converts this GomokuDrawRespondReq to JSON.
         * @function toJSON
         * @memberof proto.GomokuDrawRespondReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuDrawRespondReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuDrawRespondReq
         * @function getTypeUrl
         * @memberof proto.GomokuDrawRespondReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuDrawRespondReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuDrawRespondReq";
        };

        return GomokuDrawRespondReq;
    })();

    proto.GomokuDrawRespondResp = (function() {

        /**
         * Properties of a GomokuDrawRespondResp.
         * @memberof proto
         * @interface IGomokuDrawRespondResp
         * @property {proto.ErrorCode|null} [code] GomokuDrawRespondResp code
         */

        /**
         * Constructs a new GomokuDrawRespondResp.
         * @memberof proto
         * @classdesc Represents a GomokuDrawRespondResp.
         * @implements IGomokuDrawRespondResp
         * @constructor
         * @param {proto.IGomokuDrawRespondResp=} [properties] Properties to set
         */
        function GomokuDrawRespondResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuDrawRespondResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.GomokuDrawRespondResp
         * @instance
         */
        GomokuDrawRespondResp.prototype.code = 0;

        /**
         * Creates a new GomokuDrawRespondResp instance using the specified properties.
         * @function create
         * @memberof proto.GomokuDrawRespondResp
         * @static
         * @param {proto.IGomokuDrawRespondResp=} [properties] Properties to set
         * @returns {proto.GomokuDrawRespondResp} GomokuDrawRespondResp instance
         */
        GomokuDrawRespondResp.create = function create(properties) {
            return new GomokuDrawRespondResp(properties);
        };

        /**
         * Encodes the specified GomokuDrawRespondResp message. Does not implicitly {@link proto.GomokuDrawRespondResp.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuDrawRespondResp
         * @static
         * @param {proto.IGomokuDrawRespondResp} message GomokuDrawRespondResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuDrawRespondResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            return writer;
        };

        /**
         * Encodes the specified GomokuDrawRespondResp message, length delimited. Does not implicitly {@link proto.GomokuDrawRespondResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuDrawRespondResp
         * @static
         * @param {proto.IGomokuDrawRespondResp} message GomokuDrawRespondResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuDrawRespondResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuDrawRespondResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuDrawRespondResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuDrawRespondResp} GomokuDrawRespondResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuDrawRespondResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuDrawRespondResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuDrawRespondResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuDrawRespondResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuDrawRespondResp} GomokuDrawRespondResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuDrawRespondResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuDrawRespondResp message.
         * @function verify
         * @memberof proto.GomokuDrawRespondResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuDrawRespondResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 100:
                case 101:
                case 102:
                case 200:
                case 201:
                case 202:
                case 203:
                case 300:
                case 301:
                case 302:
                case 303:
                case 304:
                case 305:
                case 306:
                case 400:
                case 401:
                case 403:
                case 800:
                case 801:
                case 900:
                    break;
                }
            return null;
        };

        /**
         * Creates a GomokuDrawRespondResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuDrawRespondResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuDrawRespondResp} GomokuDrawRespondResp
         */
        GomokuDrawRespondResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuDrawRespondResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuDrawRespondResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuDrawRespondResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrUnknown":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServerBusy":
            case 4:
                message.code = 4;
                break;
            case "LoginAlreadyLogin":
            case 100:
                message.code = 100;
                break;
            case "LoginInvalidAccount":
            case 101:
                message.code = 101;
                break;
            case "LoginSectorNotFound":
            case 102:
                message.code = 102;
                break;
            case "BeanNotEnough":
            case 200:
                message.code = 200;
                break;
            case "MatchAlreadyInQueue":
            case 201:
                message.code = 201;
                break;
            case "MatchNotInQueue":
            case 202:
                message.code = 202;
                break;
            case "MatchAlreadyInRoom":
            case 203:
                message.code = 203;
                break;
            case "GomokuRoomNotFound":
            case 300:
                message.code = 300;
                break;
            case "GomokuNotYourTurn":
            case 301:
                message.code = 301;
                break;
            case "GomokuCellOccupied":
            case 302:
                message.code = 302;
                break;
            case "GomokuOutOfBounds":
            case 303:
                message.code = 303;
                break;
            case "GomokuAlreadyFinished":
            case 304:
                message.code = 304;
                break;
            case "GomokuDrawAlreadyPending":
            case 305:
                message.code = 305;
                break;
            case "GomokuDrawNoPending":
            case 306:
                message.code = 306;
                break;
            case "ChatEmptyContent":
            case 400:
                message.code = 400;
                break;
            case "ChatTooLong":
            case 401:
                message.code = 401;
                break;
            case "ChatNotInRoom":
            case 403:
                message.code = 403;
                break;
            case "ShopDailyLimit":
            case 800:
                message.code = 800;
                break;
            case "ShopOfferChanged":
            case 801:
                message.code = 801;
                break;
            case "GomokuReplayUnavailable":
            case 900:
                message.code = 900;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a GomokuDrawRespondResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuDrawRespondResp
         * @static
         * @param {proto.GomokuDrawRespondResp} message GomokuDrawRespondResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuDrawRespondResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.code = options.enums === String ? "ErrOk" : 0;
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            return object;
        };

        /**
         * Converts this GomokuDrawRespondResp to JSON.
         * @function toJSON
         * @memberof proto.GomokuDrawRespondResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuDrawRespondResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuDrawRespondResp
         * @function getTypeUrl
         * @memberof proto.GomokuDrawRespondResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuDrawRespondResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuDrawRespondResp";
        };

        return GomokuDrawRespondResp;
    })();

    proto.GomokuReplayListReq = (function() {

        /**
         * Properties of a GomokuReplayListReq.
         * @memberof proto
         * @interface IGomokuReplayListReq
         */

        /**
         * Constructs a new GomokuReplayListReq.
         * @memberof proto
         * @classdesc Represents a GomokuReplayListReq.
         * @implements IGomokuReplayListReq
         * @constructor
         * @param {proto.IGomokuReplayListReq=} [properties] Properties to set
         */
        function GomokuReplayListReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new GomokuReplayListReq instance using the specified properties.
         * @function create
         * @memberof proto.GomokuReplayListReq
         * @static
         * @param {proto.IGomokuReplayListReq=} [properties] Properties to set
         * @returns {proto.GomokuReplayListReq} GomokuReplayListReq instance
         */
        GomokuReplayListReq.create = function create(properties) {
            return new GomokuReplayListReq(properties);
        };

        /**
         * Encodes the specified GomokuReplayListReq message. Does not implicitly {@link proto.GomokuReplayListReq.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuReplayListReq
         * @static
         * @param {proto.IGomokuReplayListReq} message GomokuReplayListReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuReplayListReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            return writer;
        };

        /**
         * Encodes the specified GomokuReplayListReq message, length delimited. Does not implicitly {@link proto.GomokuReplayListReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuReplayListReq
         * @static
         * @param {proto.IGomokuReplayListReq} message GomokuReplayListReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuReplayListReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuReplayListReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuReplayListReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuReplayListReq} GomokuReplayListReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuReplayListReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuReplayListReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuReplayListReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuReplayListReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuReplayListReq} GomokuReplayListReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuReplayListReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuReplayListReq message.
         * @function verify
         * @memberof proto.GomokuReplayListReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuReplayListReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            return null;
        };

        /**
         * Creates a GomokuReplayListReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuReplayListReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuReplayListReq} GomokuReplayListReq
         */
        GomokuReplayListReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuReplayListReq)
                return object;
            return new $root.proto.GomokuReplayListReq();
        };

        /**
         * Creates a plain object from a GomokuReplayListReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuReplayListReq
         * @static
         * @param {proto.GomokuReplayListReq} message GomokuReplayListReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuReplayListReq.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this GomokuReplayListReq to JSON.
         * @function toJSON
         * @memberof proto.GomokuReplayListReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuReplayListReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuReplayListReq
         * @function getTypeUrl
         * @memberof proto.GomokuReplayListReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuReplayListReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuReplayListReq";
        };

        return GomokuReplayListReq;
    })();

    proto.GomokuReplayListResp = (function() {

        /**
         * Properties of a GomokuReplayListResp.
         * @memberof proto
         * @interface IGomokuReplayListResp
         * @property {proto.ErrorCode|null} [code] GomokuReplayListResp code
         * @property {Array.<proto.IGomokuReplaySummary>|null} [games] GomokuReplayListResp games
         */

        /**
         * Constructs a new GomokuReplayListResp.
         * @memberof proto
         * @classdesc Represents a GomokuReplayListResp.
         * @implements IGomokuReplayListResp
         * @constructor
         * @param {proto.IGomokuReplayListResp=} [properties] Properties to set
         */
        function GomokuReplayListResp(properties) {
            this.games = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuReplayListResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.GomokuReplayListResp
         * @instance
         */
        GomokuReplayListResp.prototype.code = 0;

        /**
         * GomokuReplayListResp games.
         * @member {Array.<proto.IGomokuReplaySummary>} games
         * @memberof proto.GomokuReplayListResp
         * @instance
         */
        GomokuReplayListResp.prototype.games = $util.emptyArray;

        /**
         * Creates a new GomokuReplayListResp instance using the specified properties.
         * @function create
         * @memberof proto.GomokuReplayListResp
         * @static
         * @param {proto.IGomokuReplayListResp=} [properties] Properties to set
         * @returns {proto.GomokuReplayListResp} GomokuReplayListResp instance
         */
        GomokuReplayListResp.create = function create(properties) {
            return new GomokuReplayListResp(properties);
        };

        /**
         * Encodes the specified GomokuReplayListResp message. Does not implicitly {@link proto.GomokuReplayListResp.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuReplayListResp
         * @static
         * @param {proto.IGomokuReplayListResp} message GomokuReplayListResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuReplayListResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.games != null && message.games.length)
                for (let i = 0; i < message.games.length; ++i)
                    $root.proto.GomokuReplaySummary.encode(message.games[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified GomokuReplayListResp message, length delimited. Does not implicitly {@link proto.GomokuReplayListResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuReplayListResp
         * @static
         * @param {proto.IGomokuReplayListResp} message GomokuReplayListResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuReplayListResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuReplayListResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuReplayListResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuReplayListResp} GomokuReplayListResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuReplayListResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuReplayListResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        if (!(message.games && message.games.length))
                            message.games = [];
                        message.games.push($root.proto.GomokuReplaySummary.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuReplayListResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuReplayListResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuReplayListResp} GomokuReplayListResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuReplayListResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuReplayListResp message.
         * @function verify
         * @memberof proto.GomokuReplayListResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuReplayListResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 100:
                case 101:
                case 102:
                case 200:
                case 201:
                case 202:
                case 203:
                case 300:
                case 301:
                case 302:
                case 303:
                case 304:
                case 305:
                case 306:
                case 400:
                case 401:
                case 403:
                case 800:
                case 801:
                case 900:
                    break;
                }
            if (message.games != null && Object.hasOwnProperty.call(message, "games")) {
                if (!Array.isArray(message.games))
                    return "games: array expected";
                for (let i = 0; i < message.games.length; ++i) {
                    let error = $root.proto.GomokuReplaySummary.verify(message.games[i], long + 1);
                    if (error)
                        return "games." + error;
                }
            }
            return null;
        };

        /**
         * Creates a GomokuReplayListResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuReplayListResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuReplayListResp} GomokuReplayListResp
         */
        GomokuReplayListResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuReplayListResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuReplayListResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuReplayListResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrUnknown":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServerBusy":
            case 4:
                message.code = 4;
                break;
            case "LoginAlreadyLogin":
            case 100:
                message.code = 100;
                break;
            case "LoginInvalidAccount":
            case 101:
                message.code = 101;
                break;
            case "LoginSectorNotFound":
            case 102:
                message.code = 102;
                break;
            case "BeanNotEnough":
            case 200:
                message.code = 200;
                break;
            case "MatchAlreadyInQueue":
            case 201:
                message.code = 201;
                break;
            case "MatchNotInQueue":
            case 202:
                message.code = 202;
                break;
            case "MatchAlreadyInRoom":
            case 203:
                message.code = 203;
                break;
            case "GomokuRoomNotFound":
            case 300:
                message.code = 300;
                break;
            case "GomokuNotYourTurn":
            case 301:
                message.code = 301;
                break;
            case "GomokuCellOccupied":
            case 302:
                message.code = 302;
                break;
            case "GomokuOutOfBounds":
            case 303:
                message.code = 303;
                break;
            case "GomokuAlreadyFinished":
            case 304:
                message.code = 304;
                break;
            case "GomokuDrawAlreadyPending":
            case 305:
                message.code = 305;
                break;
            case "GomokuDrawNoPending":
            case 306:
                message.code = 306;
                break;
            case "ChatEmptyContent":
            case 400:
                message.code = 400;
                break;
            case "ChatTooLong":
            case 401:
                message.code = 401;
                break;
            case "ChatNotInRoom":
            case 403:
                message.code = 403;
                break;
            case "ShopDailyLimit":
            case 800:
                message.code = 800;
                break;
            case "ShopOfferChanged":
            case 801:
                message.code = 801;
                break;
            case "GomokuReplayUnavailable":
            case 900:
                message.code = 900;
                break;
            }
            if (object.games) {
                if (!Array.isArray(object.games))
                    throw TypeError(".proto.GomokuReplayListResp.games: array expected");
                message.games = [];
                for (let i = 0; i < object.games.length; ++i) {
                    if (!$util.isObject(object.games[i]))
                        throw TypeError(".proto.GomokuReplayListResp.games: object expected");
                    message.games[i] = $root.proto.GomokuReplaySummary.fromObject(object.games[i], long + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a GomokuReplayListResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuReplayListResp
         * @static
         * @param {proto.GomokuReplayListResp} message GomokuReplayListResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuReplayListResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.games = [];
            if (options.defaults)
                object.code = options.enums === String ? "ErrOk" : 0;
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            if (message.games && message.games.length) {
                object.games = [];
                for (let j = 0; j < message.games.length; ++j)
                    object.games[j] = $root.proto.GomokuReplaySummary.toObject(message.games[j], options, q + 1);
            }
            return object;
        };

        /**
         * Converts this GomokuReplayListResp to JSON.
         * @function toJSON
         * @memberof proto.GomokuReplayListResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuReplayListResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuReplayListResp
         * @function getTypeUrl
         * @memberof proto.GomokuReplayListResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuReplayListResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuReplayListResp";
        };

        return GomokuReplayListResp;
    })();

    proto.GomokuReplayPlayReq = (function() {

        /**
         * Properties of a GomokuReplayPlayReq.
         * @memberof proto
         * @interface IGomokuReplayPlayReq
         * @property {number|Long|null} [replayId] GomokuReplayPlayReq replayId
         */

        /**
         * Constructs a new GomokuReplayPlayReq.
         * @memberof proto
         * @classdesc Represents a GomokuReplayPlayReq.
         * @implements IGomokuReplayPlayReq
         * @constructor
         * @param {proto.IGomokuReplayPlayReq=} [properties] Properties to set
         */
        function GomokuReplayPlayReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuReplayPlayReq replayId.
         * @member {number|Long} replayId
         * @memberof proto.GomokuReplayPlayReq
         * @instance
         */
        GomokuReplayPlayReq.prototype.replayId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new GomokuReplayPlayReq instance using the specified properties.
         * @function create
         * @memberof proto.GomokuReplayPlayReq
         * @static
         * @param {proto.IGomokuReplayPlayReq=} [properties] Properties to set
         * @returns {proto.GomokuReplayPlayReq} GomokuReplayPlayReq instance
         */
        GomokuReplayPlayReq.create = function create(properties) {
            return new GomokuReplayPlayReq(properties);
        };

        /**
         * Encodes the specified GomokuReplayPlayReq message. Does not implicitly {@link proto.GomokuReplayPlayReq.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuReplayPlayReq
         * @static
         * @param {proto.IGomokuReplayPlayReq} message GomokuReplayPlayReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuReplayPlayReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.replayId != null && Object.hasOwnProperty.call(message, "replayId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.replayId);
            return writer;
        };

        /**
         * Encodes the specified GomokuReplayPlayReq message, length delimited. Does not implicitly {@link proto.GomokuReplayPlayReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuReplayPlayReq
         * @static
         * @param {proto.IGomokuReplayPlayReq} message GomokuReplayPlayReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuReplayPlayReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuReplayPlayReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuReplayPlayReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuReplayPlayReq} GomokuReplayPlayReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuReplayPlayReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuReplayPlayReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.replayId = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuReplayPlayReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuReplayPlayReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuReplayPlayReq} GomokuReplayPlayReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuReplayPlayReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuReplayPlayReq message.
         * @function verify
         * @memberof proto.GomokuReplayPlayReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuReplayPlayReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.replayId != null && Object.hasOwnProperty.call(message, "replayId"))
                if (!$util.isInteger(message.replayId) && !(message.replayId && $util.isInteger(message.replayId.low) && $util.isInteger(message.replayId.high)))
                    return "replayId: integer|Long expected";
            return null;
        };

        /**
         * Creates a GomokuReplayPlayReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuReplayPlayReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuReplayPlayReq} GomokuReplayPlayReq
         */
        GomokuReplayPlayReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuReplayPlayReq)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuReplayPlayReq: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuReplayPlayReq();
            if (object.replayId != null)
                if ($util.Long)
                    message.replayId = $util.Long.fromValue(object.replayId, false);
                else if (typeof object.replayId === "string")
                    message.replayId = parseInt(object.replayId, 10);
                else if (typeof object.replayId === "number")
                    message.replayId = object.replayId;
                else if (typeof object.replayId === "object")
                    message.replayId = new $util.LongBits(object.replayId.low >>> 0, object.replayId.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a GomokuReplayPlayReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuReplayPlayReq
         * @static
         * @param {proto.GomokuReplayPlayReq} message GomokuReplayPlayReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuReplayPlayReq.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.replayId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.replayId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            if (message.replayId != null && Object.hasOwnProperty.call(message, "replayId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.replayId = typeof message.replayId === "number" ? BigInt(message.replayId) : $util.Long.fromBits(message.replayId.low >>> 0, message.replayId.high >>> 0, false).toBigInt();
                else if (typeof message.replayId === "number")
                    object.replayId = options.longs === String ? String(message.replayId) : message.replayId;
                else
                    object.replayId = options.longs === String ? $util.Long.prototype.toString.call(message.replayId) : options.longs === Number ? new $util.LongBits(message.replayId.low >>> 0, message.replayId.high >>> 0).toNumber() : message.replayId;
            return object;
        };

        /**
         * Converts this GomokuReplayPlayReq to JSON.
         * @function toJSON
         * @memberof proto.GomokuReplayPlayReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuReplayPlayReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuReplayPlayReq
         * @function getTypeUrl
         * @memberof proto.GomokuReplayPlayReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuReplayPlayReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuReplayPlayReq";
        };

        return GomokuReplayPlayReq;
    })();

    proto.GomokuReplayPlayResp = (function() {

        /**
         * Properties of a GomokuReplayPlayResp.
         * @memberof proto
         * @interface IGomokuReplayPlayResp
         * @property {proto.ErrorCode|null} [code] GomokuReplayPlayResp code
         * @property {number|Long|null} [replayId] GomokuReplayPlayResp replayId
         * @property {Array.<proto.IGomokuReplayAction>|null} [actions] GomokuReplayPlayResp actions
         */

        /**
         * Constructs a new GomokuReplayPlayResp.
         * @memberof proto
         * @classdesc Represents a GomokuReplayPlayResp.
         * @implements IGomokuReplayPlayResp
         * @constructor
         * @param {proto.IGomokuReplayPlayResp=} [properties] Properties to set
         */
        function GomokuReplayPlayResp(properties) {
            this.actions = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuReplayPlayResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.GomokuReplayPlayResp
         * @instance
         */
        GomokuReplayPlayResp.prototype.code = 0;

        /**
         * GomokuReplayPlayResp replayId.
         * @member {number|Long} replayId
         * @memberof proto.GomokuReplayPlayResp
         * @instance
         */
        GomokuReplayPlayResp.prototype.replayId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuReplayPlayResp actions.
         * @member {Array.<proto.IGomokuReplayAction>} actions
         * @memberof proto.GomokuReplayPlayResp
         * @instance
         */
        GomokuReplayPlayResp.prototype.actions = $util.emptyArray;

        /**
         * Creates a new GomokuReplayPlayResp instance using the specified properties.
         * @function create
         * @memberof proto.GomokuReplayPlayResp
         * @static
         * @param {proto.IGomokuReplayPlayResp=} [properties] Properties to set
         * @returns {proto.GomokuReplayPlayResp} GomokuReplayPlayResp instance
         */
        GomokuReplayPlayResp.create = function create(properties) {
            return new GomokuReplayPlayResp(properties);
        };

        /**
         * Encodes the specified GomokuReplayPlayResp message. Does not implicitly {@link proto.GomokuReplayPlayResp.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuReplayPlayResp
         * @static
         * @param {proto.IGomokuReplayPlayResp} message GomokuReplayPlayResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuReplayPlayResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.replayId != null && Object.hasOwnProperty.call(message, "replayId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.replayId);
            if (message.actions != null && message.actions.length)
                for (let i = 0; i < message.actions.length; ++i)
                    $root.proto.GomokuReplayAction.encode(message.actions[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified GomokuReplayPlayResp message, length delimited. Does not implicitly {@link proto.GomokuReplayPlayResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuReplayPlayResp
         * @static
         * @param {proto.IGomokuReplayPlayResp} message GomokuReplayPlayResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuReplayPlayResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuReplayPlayResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuReplayPlayResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuReplayPlayResp} GomokuReplayPlayResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuReplayPlayResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuReplayPlayResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.replayId = reader.int64();
                        break;
                    }
                case 3: {
                        if (!(message.actions && message.actions.length))
                            message.actions = [];
                        message.actions.push($root.proto.GomokuReplayAction.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuReplayPlayResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuReplayPlayResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuReplayPlayResp} GomokuReplayPlayResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuReplayPlayResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuReplayPlayResp message.
         * @function verify
         * @memberof proto.GomokuReplayPlayResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuReplayPlayResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 100:
                case 101:
                case 102:
                case 200:
                case 201:
                case 202:
                case 203:
                case 300:
                case 301:
                case 302:
                case 303:
                case 304:
                case 305:
                case 306:
                case 400:
                case 401:
                case 403:
                case 800:
                case 801:
                case 900:
                    break;
                }
            if (message.replayId != null && Object.hasOwnProperty.call(message, "replayId"))
                if (!$util.isInteger(message.replayId) && !(message.replayId && $util.isInteger(message.replayId.low) && $util.isInteger(message.replayId.high)))
                    return "replayId: integer|Long expected";
            if (message.actions != null && Object.hasOwnProperty.call(message, "actions")) {
                if (!Array.isArray(message.actions))
                    return "actions: array expected";
                for (let i = 0; i < message.actions.length; ++i) {
                    let error = $root.proto.GomokuReplayAction.verify(message.actions[i], long + 1);
                    if (error)
                        return "actions." + error;
                }
            }
            return null;
        };

        /**
         * Creates a GomokuReplayPlayResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuReplayPlayResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuReplayPlayResp} GomokuReplayPlayResp
         */
        GomokuReplayPlayResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuReplayPlayResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuReplayPlayResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuReplayPlayResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrUnknown":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServerBusy":
            case 4:
                message.code = 4;
                break;
            case "LoginAlreadyLogin":
            case 100:
                message.code = 100;
                break;
            case "LoginInvalidAccount":
            case 101:
                message.code = 101;
                break;
            case "LoginSectorNotFound":
            case 102:
                message.code = 102;
                break;
            case "BeanNotEnough":
            case 200:
                message.code = 200;
                break;
            case "MatchAlreadyInQueue":
            case 201:
                message.code = 201;
                break;
            case "MatchNotInQueue":
            case 202:
                message.code = 202;
                break;
            case "MatchAlreadyInRoom":
            case 203:
                message.code = 203;
                break;
            case "GomokuRoomNotFound":
            case 300:
                message.code = 300;
                break;
            case "GomokuNotYourTurn":
            case 301:
                message.code = 301;
                break;
            case "GomokuCellOccupied":
            case 302:
                message.code = 302;
                break;
            case "GomokuOutOfBounds":
            case 303:
                message.code = 303;
                break;
            case "GomokuAlreadyFinished":
            case 304:
                message.code = 304;
                break;
            case "GomokuDrawAlreadyPending":
            case 305:
                message.code = 305;
                break;
            case "GomokuDrawNoPending":
            case 306:
                message.code = 306;
                break;
            case "ChatEmptyContent":
            case 400:
                message.code = 400;
                break;
            case "ChatTooLong":
            case 401:
                message.code = 401;
                break;
            case "ChatNotInRoom":
            case 403:
                message.code = 403;
                break;
            case "ShopDailyLimit":
            case 800:
                message.code = 800;
                break;
            case "ShopOfferChanged":
            case 801:
                message.code = 801;
                break;
            case "GomokuReplayUnavailable":
            case 900:
                message.code = 900;
                break;
            }
            if (object.replayId != null)
                if ($util.Long)
                    message.replayId = $util.Long.fromValue(object.replayId, false);
                else if (typeof object.replayId === "string")
                    message.replayId = parseInt(object.replayId, 10);
                else if (typeof object.replayId === "number")
                    message.replayId = object.replayId;
                else if (typeof object.replayId === "object")
                    message.replayId = new $util.LongBits(object.replayId.low >>> 0, object.replayId.high >>> 0).toNumber();
            if (object.actions) {
                if (!Array.isArray(object.actions))
                    throw TypeError(".proto.GomokuReplayPlayResp.actions: array expected");
                message.actions = [];
                for (let i = 0; i < object.actions.length; ++i) {
                    if (!$util.isObject(object.actions[i]))
                        throw TypeError(".proto.GomokuReplayPlayResp.actions: object expected");
                    message.actions[i] = $root.proto.GomokuReplayAction.fromObject(object.actions[i], long + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a GomokuReplayPlayResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuReplayPlayResp
         * @static
         * @param {proto.GomokuReplayPlayResp} message GomokuReplayPlayResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuReplayPlayResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.actions = [];
            if (options.defaults) {
                object.code = options.enums === String ? "ErrOk" : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.replayId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.replayId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            if (message.replayId != null && Object.hasOwnProperty.call(message, "replayId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.replayId = typeof message.replayId === "number" ? BigInt(message.replayId) : $util.Long.fromBits(message.replayId.low >>> 0, message.replayId.high >>> 0, false).toBigInt();
                else if (typeof message.replayId === "number")
                    object.replayId = options.longs === String ? String(message.replayId) : message.replayId;
                else
                    object.replayId = options.longs === String ? $util.Long.prototype.toString.call(message.replayId) : options.longs === Number ? new $util.LongBits(message.replayId.low >>> 0, message.replayId.high >>> 0).toNumber() : message.replayId;
            if (message.actions && message.actions.length) {
                object.actions = [];
                for (let j = 0; j < message.actions.length; ++j)
                    object.actions[j] = $root.proto.GomokuReplayAction.toObject(message.actions[j], options, q + 1);
            }
            return object;
        };

        /**
         * Converts this GomokuReplayPlayResp to JSON.
         * @function toJSON
         * @memberof proto.GomokuReplayPlayResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuReplayPlayResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuReplayPlayResp
         * @function getTypeUrl
         * @memberof proto.GomokuReplayPlayResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuReplayPlayResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuReplayPlayResp";
        };

        return GomokuReplayPlayResp;
    })();

    proto.GomokuMatchSuccessPush = (function() {

        /**
         * Properties of a GomokuMatchSuccessPush.
         * @memberof proto
         * @interface IGomokuMatchSuccessPush
         * @property {number|Long|null} [roomId] GomokuMatchSuccessPush roomId
         * @property {number|Long|null} [opponentId] GomokuMatchSuccessPush opponentId
         * @property {string|null} [opponentName] GomokuMatchSuccessPush opponentName
         * @property {number|null} [myColor] GomokuMatchSuccessPush myColor
         */

        /**
         * Constructs a new GomokuMatchSuccessPush.
         * @memberof proto
         * @classdesc Represents a GomokuMatchSuccessPush.
         * @implements IGomokuMatchSuccessPush
         * @constructor
         * @param {proto.IGomokuMatchSuccessPush=} [properties] Properties to set
         */
        function GomokuMatchSuccessPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuMatchSuccessPush roomId.
         * @member {number|Long} roomId
         * @memberof proto.GomokuMatchSuccessPush
         * @instance
         */
        GomokuMatchSuccessPush.prototype.roomId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuMatchSuccessPush opponentId.
         * @member {number|Long} opponentId
         * @memberof proto.GomokuMatchSuccessPush
         * @instance
         */
        GomokuMatchSuccessPush.prototype.opponentId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuMatchSuccessPush opponentName.
         * @member {string} opponentName
         * @memberof proto.GomokuMatchSuccessPush
         * @instance
         */
        GomokuMatchSuccessPush.prototype.opponentName = "";

        /**
         * GomokuMatchSuccessPush myColor.
         * @member {number} myColor
         * @memberof proto.GomokuMatchSuccessPush
         * @instance
         */
        GomokuMatchSuccessPush.prototype.myColor = 0;

        /**
         * Creates a new GomokuMatchSuccessPush instance using the specified properties.
         * @function create
         * @memberof proto.GomokuMatchSuccessPush
         * @static
         * @param {proto.IGomokuMatchSuccessPush=} [properties] Properties to set
         * @returns {proto.GomokuMatchSuccessPush} GomokuMatchSuccessPush instance
         */
        GomokuMatchSuccessPush.create = function create(properties) {
            return new GomokuMatchSuccessPush(properties);
        };

        /**
         * Encodes the specified GomokuMatchSuccessPush message. Does not implicitly {@link proto.GomokuMatchSuccessPush.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuMatchSuccessPush
         * @static
         * @param {proto.IGomokuMatchSuccessPush} message GomokuMatchSuccessPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMatchSuccessPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.roomId);
            if (message.opponentId != null && Object.hasOwnProperty.call(message, "opponentId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.opponentId);
            if (message.opponentName != null && Object.hasOwnProperty.call(message, "opponentName"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.opponentName);
            if (message.myColor != null && Object.hasOwnProperty.call(message, "myColor"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.myColor);
            return writer;
        };

        /**
         * Encodes the specified GomokuMatchSuccessPush message, length delimited. Does not implicitly {@link proto.GomokuMatchSuccessPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuMatchSuccessPush
         * @static
         * @param {proto.IGomokuMatchSuccessPush} message GomokuMatchSuccessPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMatchSuccessPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuMatchSuccessPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuMatchSuccessPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuMatchSuccessPush} GomokuMatchSuccessPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMatchSuccessPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuMatchSuccessPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.roomId = reader.int64();
                        break;
                    }
                case 2: {
                        message.opponentId = reader.int64();
                        break;
                    }
                case 3: {
                        message.opponentName = reader.string();
                        break;
                    }
                case 4: {
                        message.myColor = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuMatchSuccessPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuMatchSuccessPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuMatchSuccessPush} GomokuMatchSuccessPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMatchSuccessPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuMatchSuccessPush message.
         * @function verify
         * @memberof proto.GomokuMatchSuccessPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuMatchSuccessPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (!$util.isInteger(message.roomId) && !(message.roomId && $util.isInteger(message.roomId.low) && $util.isInteger(message.roomId.high)))
                    return "roomId: integer|Long expected";
            if (message.opponentId != null && Object.hasOwnProperty.call(message, "opponentId"))
                if (!$util.isInteger(message.opponentId) && !(message.opponentId && $util.isInteger(message.opponentId.low) && $util.isInteger(message.opponentId.high)))
                    return "opponentId: integer|Long expected";
            if (message.opponentName != null && Object.hasOwnProperty.call(message, "opponentName"))
                if (!$util.isString(message.opponentName))
                    return "opponentName: string expected";
            if (message.myColor != null && Object.hasOwnProperty.call(message, "myColor"))
                if (!$util.isInteger(message.myColor))
                    return "myColor: integer expected";
            return null;
        };

        /**
         * Creates a GomokuMatchSuccessPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuMatchSuccessPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuMatchSuccessPush} GomokuMatchSuccessPush
         */
        GomokuMatchSuccessPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuMatchSuccessPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuMatchSuccessPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuMatchSuccessPush();
            if (object.roomId != null)
                if ($util.Long)
                    message.roomId = $util.Long.fromValue(object.roomId, false);
                else if (typeof object.roomId === "string")
                    message.roomId = parseInt(object.roomId, 10);
                else if (typeof object.roomId === "number")
                    message.roomId = object.roomId;
                else if (typeof object.roomId === "object")
                    message.roomId = new $util.LongBits(object.roomId.low >>> 0, object.roomId.high >>> 0).toNumber();
            if (object.opponentId != null)
                if ($util.Long)
                    message.opponentId = $util.Long.fromValue(object.opponentId, false);
                else if (typeof object.opponentId === "string")
                    message.opponentId = parseInt(object.opponentId, 10);
                else if (typeof object.opponentId === "number")
                    message.opponentId = object.opponentId;
                else if (typeof object.opponentId === "object")
                    message.opponentId = new $util.LongBits(object.opponentId.low >>> 0, object.opponentId.high >>> 0).toNumber();
            if (object.opponentName != null)
                message.opponentName = String(object.opponentName);
            if (object.myColor != null)
                message.myColor = object.myColor | 0;
            return message;
        };

        /**
         * Creates a plain object from a GomokuMatchSuccessPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuMatchSuccessPush
         * @static
         * @param {proto.GomokuMatchSuccessPush} message GomokuMatchSuccessPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuMatchSuccessPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.roomId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.roomId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.opponentId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.opponentId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.opponentName = "";
                object.myColor = 0;
            }
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.roomId = typeof message.roomId === "number" ? BigInt(message.roomId) : $util.Long.fromBits(message.roomId.low >>> 0, message.roomId.high >>> 0, false).toBigInt();
                else if (typeof message.roomId === "number")
                    object.roomId = options.longs === String ? String(message.roomId) : message.roomId;
                else
                    object.roomId = options.longs === String ? $util.Long.prototype.toString.call(message.roomId) : options.longs === Number ? new $util.LongBits(message.roomId.low >>> 0, message.roomId.high >>> 0).toNumber() : message.roomId;
            if (message.opponentId != null && Object.hasOwnProperty.call(message, "opponentId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.opponentId = typeof message.opponentId === "number" ? BigInt(message.opponentId) : $util.Long.fromBits(message.opponentId.low >>> 0, message.opponentId.high >>> 0, false).toBigInt();
                else if (typeof message.opponentId === "number")
                    object.opponentId = options.longs === String ? String(message.opponentId) : message.opponentId;
                else
                    object.opponentId = options.longs === String ? $util.Long.prototype.toString.call(message.opponentId) : options.longs === Number ? new $util.LongBits(message.opponentId.low >>> 0, message.opponentId.high >>> 0).toNumber() : message.opponentId;
            if (message.opponentName != null && Object.hasOwnProperty.call(message, "opponentName"))
                object.opponentName = message.opponentName;
            if (message.myColor != null && Object.hasOwnProperty.call(message, "myColor"))
                object.myColor = message.myColor;
            return object;
        };

        /**
         * Converts this GomokuMatchSuccessPush to JSON.
         * @function toJSON
         * @memberof proto.GomokuMatchSuccessPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuMatchSuccessPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuMatchSuccessPush
         * @function getTypeUrl
         * @memberof proto.GomokuMatchSuccessPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuMatchSuccessPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuMatchSuccessPush";
        };

        return GomokuMatchSuccessPush;
    })();

    proto.GomokuRoomSnapshotPush = (function() {

        /**
         * Properties of a GomokuRoomSnapshotPush.
         * @memberof proto
         * @interface IGomokuRoomSnapshotPush
         * @property {number|Long|null} [roomId] GomokuRoomSnapshotPush roomId
         * @property {Array.<proto.IGomokuRoomPlayerInfo>|null} [players] GomokuRoomSnapshotPush players
         * @property {Array.<number>|null} [board] GomokuRoomSnapshotPush board
         * @property {proto.GomokuPieceColor|null} [currentTurn] GomokuRoomSnapshotPush currentTurn
         * @property {proto.IGomokuMoveRecord|null} [lastMove] GomokuRoomSnapshotPush lastMove
         * @property {number|null} [totalSteps] GomokuRoomSnapshotPush totalSteps
         * @property {boolean|null} [finished] GomokuRoomSnapshotPush finished
         * @property {number|Long|null} [pendingDrawOfferBy] GomokuRoomSnapshotPush pendingDrawOfferBy
         * @property {Array.<proto.IChatMessage>|null} [recentChats] GomokuRoomSnapshotPush recentChats
         */

        /**
         * Constructs a new GomokuRoomSnapshotPush.
         * @memberof proto
         * @classdesc Represents a GomokuRoomSnapshotPush.
         * @implements IGomokuRoomSnapshotPush
         * @constructor
         * @param {proto.IGomokuRoomSnapshotPush=} [properties] Properties to set
         */
        function GomokuRoomSnapshotPush(properties) {
            this.players = [];
            this.board = [];
            this.recentChats = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuRoomSnapshotPush roomId.
         * @member {number|Long} roomId
         * @memberof proto.GomokuRoomSnapshotPush
         * @instance
         */
        GomokuRoomSnapshotPush.prototype.roomId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuRoomSnapshotPush players.
         * @member {Array.<proto.IGomokuRoomPlayerInfo>} players
         * @memberof proto.GomokuRoomSnapshotPush
         * @instance
         */
        GomokuRoomSnapshotPush.prototype.players = $util.emptyArray;

        /**
         * GomokuRoomSnapshotPush board.
         * @member {Array.<number>} board
         * @memberof proto.GomokuRoomSnapshotPush
         * @instance
         */
        GomokuRoomSnapshotPush.prototype.board = $util.emptyArray;

        /**
         * GomokuRoomSnapshotPush currentTurn.
         * @member {proto.GomokuPieceColor} currentTurn
         * @memberof proto.GomokuRoomSnapshotPush
         * @instance
         */
        GomokuRoomSnapshotPush.prototype.currentTurn = 0;

        /**
         * GomokuRoomSnapshotPush lastMove.
         * @member {proto.IGomokuMoveRecord|null|undefined} lastMove
         * @memberof proto.GomokuRoomSnapshotPush
         * @instance
         */
        GomokuRoomSnapshotPush.prototype.lastMove = null;

        /**
         * GomokuRoomSnapshotPush totalSteps.
         * @member {number} totalSteps
         * @memberof proto.GomokuRoomSnapshotPush
         * @instance
         */
        GomokuRoomSnapshotPush.prototype.totalSteps = 0;

        /**
         * GomokuRoomSnapshotPush finished.
         * @member {boolean} finished
         * @memberof proto.GomokuRoomSnapshotPush
         * @instance
         */
        GomokuRoomSnapshotPush.prototype.finished = false;

        /**
         * GomokuRoomSnapshotPush pendingDrawOfferBy.
         * @member {number|Long} pendingDrawOfferBy
         * @memberof proto.GomokuRoomSnapshotPush
         * @instance
         */
        GomokuRoomSnapshotPush.prototype.pendingDrawOfferBy = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuRoomSnapshotPush recentChats.
         * @member {Array.<proto.IChatMessage>} recentChats
         * @memberof proto.GomokuRoomSnapshotPush
         * @instance
         */
        GomokuRoomSnapshotPush.prototype.recentChats = $util.emptyArray;

        /**
         * Creates a new GomokuRoomSnapshotPush instance using the specified properties.
         * @function create
         * @memberof proto.GomokuRoomSnapshotPush
         * @static
         * @param {proto.IGomokuRoomSnapshotPush=} [properties] Properties to set
         * @returns {proto.GomokuRoomSnapshotPush} GomokuRoomSnapshotPush instance
         */
        GomokuRoomSnapshotPush.create = function create(properties) {
            return new GomokuRoomSnapshotPush(properties);
        };

        /**
         * Encodes the specified GomokuRoomSnapshotPush message. Does not implicitly {@link proto.GomokuRoomSnapshotPush.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuRoomSnapshotPush
         * @static
         * @param {proto.IGomokuRoomSnapshotPush} message GomokuRoomSnapshotPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuRoomSnapshotPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.roomId);
            if (message.players != null && message.players.length)
                for (let i = 0; i < message.players.length; ++i)
                    $root.proto.GomokuRoomPlayerInfo.encode(message.players[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            if (message.board != null && message.board.length) {
                writer.uint32(/* id 3, wireType 2 =*/26).fork();
                for (let i = 0; i < message.board.length; ++i)
                    writer.int32(message.board[i]);
                writer.ldelim();
            }
            if (message.currentTurn != null && Object.hasOwnProperty.call(message, "currentTurn"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.currentTurn);
            if (message.lastMove != null && Object.hasOwnProperty.call(message, "lastMove"))
                $root.proto.GomokuMoveRecord.encode(message.lastMove, writer.uint32(/* id 5, wireType 2 =*/42).fork(), q + 1).ldelim();
            if (message.totalSteps != null && Object.hasOwnProperty.call(message, "totalSteps"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.totalSteps);
            if (message.finished != null && Object.hasOwnProperty.call(message, "finished"))
                writer.uint32(/* id 7, wireType 0 =*/56).bool(message.finished);
            if (message.pendingDrawOfferBy != null && Object.hasOwnProperty.call(message, "pendingDrawOfferBy"))
                writer.uint32(/* id 8, wireType 0 =*/64).int64(message.pendingDrawOfferBy);
            if (message.recentChats != null && message.recentChats.length)
                for (let i = 0; i < message.recentChats.length; ++i)
                    $root.proto.ChatMessage.encode(message.recentChats[i], writer.uint32(/* id 9, wireType 2 =*/74).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified GomokuRoomSnapshotPush message, length delimited. Does not implicitly {@link proto.GomokuRoomSnapshotPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuRoomSnapshotPush
         * @static
         * @param {proto.IGomokuRoomSnapshotPush} message GomokuRoomSnapshotPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuRoomSnapshotPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuRoomSnapshotPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuRoomSnapshotPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuRoomSnapshotPush} GomokuRoomSnapshotPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuRoomSnapshotPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuRoomSnapshotPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.roomId = reader.int64();
                        break;
                    }
                case 2: {
                        if (!(message.players && message.players.length))
                            message.players = [];
                        message.players.push($root.proto.GomokuRoomPlayerInfo.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 3: {
                        if (!(message.board && message.board.length))
                            message.board = [];
                        if ((tag & 7) === 2) {
                            let end2 = reader.uint32() + reader.pos;
                            if (end2 > reader.len)
                                throw RangeError("index out of range");
                            reader.len = end2;
                            while (reader.pos < end2)
                                message.board.push(reader.int32());
                            if (reader.pos !== end2)
                                throw RangeError("index out of range");
                            reader.len = end;
                        } else
                            message.board.push(reader.int32());
                        break;
                    }
                case 4: {
                        message.currentTurn = reader.int32();
                        break;
                    }
                case 5: {
                        message.lastMove = $root.proto.GomokuMoveRecord.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 6: {
                        message.totalSteps = reader.int32();
                        break;
                    }
                case 7: {
                        message.finished = reader.bool();
                        break;
                    }
                case 8: {
                        message.pendingDrawOfferBy = reader.int64();
                        break;
                    }
                case 9: {
                        if (!(message.recentChats && message.recentChats.length))
                            message.recentChats = [];
                        message.recentChats.push($root.proto.ChatMessage.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuRoomSnapshotPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuRoomSnapshotPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuRoomSnapshotPush} GomokuRoomSnapshotPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuRoomSnapshotPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuRoomSnapshotPush message.
         * @function verify
         * @memberof proto.GomokuRoomSnapshotPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuRoomSnapshotPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (!$util.isInteger(message.roomId) && !(message.roomId && $util.isInteger(message.roomId.low) && $util.isInteger(message.roomId.high)))
                    return "roomId: integer|Long expected";
            if (message.players != null && Object.hasOwnProperty.call(message, "players")) {
                if (!Array.isArray(message.players))
                    return "players: array expected";
                for (let i = 0; i < message.players.length; ++i) {
                    let error = $root.proto.GomokuRoomPlayerInfo.verify(message.players[i], long + 1);
                    if (error)
                        return "players." + error;
                }
            }
            if (message.board != null && Object.hasOwnProperty.call(message, "board")) {
                if (!Array.isArray(message.board))
                    return "board: array expected";
                for (let i = 0; i < message.board.length; ++i)
                    if (!$util.isInteger(message.board[i]))
                        return "board: integer[] expected";
            }
            if (message.currentTurn != null && Object.hasOwnProperty.call(message, "currentTurn"))
                switch (message.currentTurn) {
                default:
                    return "currentTurn: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.lastMove != null && Object.hasOwnProperty.call(message, "lastMove")) {
                let error = $root.proto.GomokuMoveRecord.verify(message.lastMove, long + 1);
                if (error)
                    return "lastMove." + error;
            }
            if (message.totalSteps != null && Object.hasOwnProperty.call(message, "totalSteps"))
                if (!$util.isInteger(message.totalSteps))
                    return "totalSteps: integer expected";
            if (message.finished != null && Object.hasOwnProperty.call(message, "finished"))
                if (typeof message.finished !== "boolean")
                    return "finished: boolean expected";
            if (message.pendingDrawOfferBy != null && Object.hasOwnProperty.call(message, "pendingDrawOfferBy"))
                if (!$util.isInteger(message.pendingDrawOfferBy) && !(message.pendingDrawOfferBy && $util.isInteger(message.pendingDrawOfferBy.low) && $util.isInteger(message.pendingDrawOfferBy.high)))
                    return "pendingDrawOfferBy: integer|Long expected";
            if (message.recentChats != null && Object.hasOwnProperty.call(message, "recentChats")) {
                if (!Array.isArray(message.recentChats))
                    return "recentChats: array expected";
                for (let i = 0; i < message.recentChats.length; ++i) {
                    let error = $root.proto.ChatMessage.verify(message.recentChats[i], long + 1);
                    if (error)
                        return "recentChats." + error;
                }
            }
            return null;
        };

        /**
         * Creates a GomokuRoomSnapshotPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuRoomSnapshotPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuRoomSnapshotPush} GomokuRoomSnapshotPush
         */
        GomokuRoomSnapshotPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuRoomSnapshotPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuRoomSnapshotPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuRoomSnapshotPush();
            if (object.roomId != null)
                if ($util.Long)
                    message.roomId = $util.Long.fromValue(object.roomId, false);
                else if (typeof object.roomId === "string")
                    message.roomId = parseInt(object.roomId, 10);
                else if (typeof object.roomId === "number")
                    message.roomId = object.roomId;
                else if (typeof object.roomId === "object")
                    message.roomId = new $util.LongBits(object.roomId.low >>> 0, object.roomId.high >>> 0).toNumber();
            if (object.players) {
                if (!Array.isArray(object.players))
                    throw TypeError(".proto.GomokuRoomSnapshotPush.players: array expected");
                message.players = [];
                for (let i = 0; i < object.players.length; ++i) {
                    if (!$util.isObject(object.players[i]))
                        throw TypeError(".proto.GomokuRoomSnapshotPush.players: object expected");
                    message.players[i] = $root.proto.GomokuRoomPlayerInfo.fromObject(object.players[i], long + 1);
                }
            }
            if (object.board) {
                if (!Array.isArray(object.board))
                    throw TypeError(".proto.GomokuRoomSnapshotPush.board: array expected");
                message.board = [];
                for (let i = 0; i < object.board.length; ++i)
                    message.board[i] = object.board[i] | 0;
            }
            switch (object.currentTurn) {
            default:
                if (typeof object.currentTurn === "number") {
                    message.currentTurn = object.currentTurn;
                    break;
                }
                break;
            case "GomokuPieceNone":
            case 0:
                message.currentTurn = 0;
                break;
            case "GomokuPieceBlack":
            case 1:
                message.currentTurn = 1;
                break;
            case "GomokuPieceWhite":
            case 2:
                message.currentTurn = 2;
                break;
            }
            if (object.lastMove != null) {
                if (!$util.isObject(object.lastMove))
                    throw TypeError(".proto.GomokuRoomSnapshotPush.lastMove: object expected");
                message.lastMove = $root.proto.GomokuMoveRecord.fromObject(object.lastMove, long + 1);
            }
            if (object.totalSteps != null)
                message.totalSteps = object.totalSteps | 0;
            if (object.finished != null)
                message.finished = Boolean(object.finished);
            if (object.pendingDrawOfferBy != null)
                if ($util.Long)
                    message.pendingDrawOfferBy = $util.Long.fromValue(object.pendingDrawOfferBy, false);
                else if (typeof object.pendingDrawOfferBy === "string")
                    message.pendingDrawOfferBy = parseInt(object.pendingDrawOfferBy, 10);
                else if (typeof object.pendingDrawOfferBy === "number")
                    message.pendingDrawOfferBy = object.pendingDrawOfferBy;
                else if (typeof object.pendingDrawOfferBy === "object")
                    message.pendingDrawOfferBy = new $util.LongBits(object.pendingDrawOfferBy.low >>> 0, object.pendingDrawOfferBy.high >>> 0).toNumber();
            if (object.recentChats) {
                if (!Array.isArray(object.recentChats))
                    throw TypeError(".proto.GomokuRoomSnapshotPush.recentChats: array expected");
                message.recentChats = [];
                for (let i = 0; i < object.recentChats.length; ++i) {
                    if (!$util.isObject(object.recentChats[i]))
                        throw TypeError(".proto.GomokuRoomSnapshotPush.recentChats: object expected");
                    message.recentChats[i] = $root.proto.ChatMessage.fromObject(object.recentChats[i], long + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a GomokuRoomSnapshotPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuRoomSnapshotPush
         * @static
         * @param {proto.GomokuRoomSnapshotPush} message GomokuRoomSnapshotPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuRoomSnapshotPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults) {
                object.players = [];
                object.board = [];
                object.recentChats = [];
            }
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.roomId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.roomId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.currentTurn = options.enums === String ? "GomokuPieceNone" : 0;
                object.lastMove = null;
                object.totalSteps = 0;
                object.finished = false;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.pendingDrawOfferBy = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.pendingDrawOfferBy = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.roomId = typeof message.roomId === "number" ? BigInt(message.roomId) : $util.Long.fromBits(message.roomId.low >>> 0, message.roomId.high >>> 0, false).toBigInt();
                else if (typeof message.roomId === "number")
                    object.roomId = options.longs === String ? String(message.roomId) : message.roomId;
                else
                    object.roomId = options.longs === String ? $util.Long.prototype.toString.call(message.roomId) : options.longs === Number ? new $util.LongBits(message.roomId.low >>> 0, message.roomId.high >>> 0).toNumber() : message.roomId;
            if (message.players && message.players.length) {
                object.players = [];
                for (let j = 0; j < message.players.length; ++j)
                    object.players[j] = $root.proto.GomokuRoomPlayerInfo.toObject(message.players[j], options, q + 1);
            }
            if (message.board && message.board.length) {
                object.board = [];
                for (let j = 0; j < message.board.length; ++j)
                    object.board[j] = message.board[j];
            }
            if (message.currentTurn != null && Object.hasOwnProperty.call(message, "currentTurn"))
                object.currentTurn = options.enums === String ? $root.proto.GomokuPieceColor[message.currentTurn] === undefined ? message.currentTurn : $root.proto.GomokuPieceColor[message.currentTurn] : message.currentTurn;
            if (message.lastMove != null && Object.hasOwnProperty.call(message, "lastMove"))
                object.lastMove = $root.proto.GomokuMoveRecord.toObject(message.lastMove, options, q + 1);
            if (message.totalSteps != null && Object.hasOwnProperty.call(message, "totalSteps"))
                object.totalSteps = message.totalSteps;
            if (message.finished != null && Object.hasOwnProperty.call(message, "finished"))
                object.finished = message.finished;
            if (message.pendingDrawOfferBy != null && Object.hasOwnProperty.call(message, "pendingDrawOfferBy"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.pendingDrawOfferBy = typeof message.pendingDrawOfferBy === "number" ? BigInt(message.pendingDrawOfferBy) : $util.Long.fromBits(message.pendingDrawOfferBy.low >>> 0, message.pendingDrawOfferBy.high >>> 0, false).toBigInt();
                else if (typeof message.pendingDrawOfferBy === "number")
                    object.pendingDrawOfferBy = options.longs === String ? String(message.pendingDrawOfferBy) : message.pendingDrawOfferBy;
                else
                    object.pendingDrawOfferBy = options.longs === String ? $util.Long.prototype.toString.call(message.pendingDrawOfferBy) : options.longs === Number ? new $util.LongBits(message.pendingDrawOfferBy.low >>> 0, message.pendingDrawOfferBy.high >>> 0).toNumber() : message.pendingDrawOfferBy;
            if (message.recentChats && message.recentChats.length) {
                object.recentChats = [];
                for (let j = 0; j < message.recentChats.length; ++j)
                    object.recentChats[j] = $root.proto.ChatMessage.toObject(message.recentChats[j], options, q + 1);
            }
            return object;
        };

        /**
         * Converts this GomokuRoomSnapshotPush to JSON.
         * @function toJSON
         * @memberof proto.GomokuRoomSnapshotPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuRoomSnapshotPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuRoomSnapshotPush
         * @function getTypeUrl
         * @memberof proto.GomokuRoomSnapshotPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuRoomSnapshotPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuRoomSnapshotPush";
        };

        return GomokuRoomSnapshotPush;
    })();

    proto.GomokuMovePush = (function() {

        /**
         * Properties of a GomokuMovePush.
         * @memberof proto
         * @interface IGomokuMovePush
         * @property {number|Long|null} [roomId] GomokuMovePush roomId
         * @property {proto.IGomokuMoveRecord|null} [move] GomokuMovePush move
         * @property {proto.GomokuPieceColor|null} [nextTurn] GomokuMovePush nextTurn
         */

        /**
         * Constructs a new GomokuMovePush.
         * @memberof proto
         * @classdesc Represents a GomokuMovePush.
         * @implements IGomokuMovePush
         * @constructor
         * @param {proto.IGomokuMovePush=} [properties] Properties to set
         */
        function GomokuMovePush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuMovePush roomId.
         * @member {number|Long} roomId
         * @memberof proto.GomokuMovePush
         * @instance
         */
        GomokuMovePush.prototype.roomId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuMovePush move.
         * @member {proto.IGomokuMoveRecord|null|undefined} move
         * @memberof proto.GomokuMovePush
         * @instance
         */
        GomokuMovePush.prototype.move = null;

        /**
         * GomokuMovePush nextTurn.
         * @member {proto.GomokuPieceColor} nextTurn
         * @memberof proto.GomokuMovePush
         * @instance
         */
        GomokuMovePush.prototype.nextTurn = 0;

        /**
         * Creates a new GomokuMovePush instance using the specified properties.
         * @function create
         * @memberof proto.GomokuMovePush
         * @static
         * @param {proto.IGomokuMovePush=} [properties] Properties to set
         * @returns {proto.GomokuMovePush} GomokuMovePush instance
         */
        GomokuMovePush.create = function create(properties) {
            return new GomokuMovePush(properties);
        };

        /**
         * Encodes the specified GomokuMovePush message. Does not implicitly {@link proto.GomokuMovePush.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuMovePush
         * @static
         * @param {proto.IGomokuMovePush} message GomokuMovePush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMovePush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.roomId);
            if (message.move != null && Object.hasOwnProperty.call(message, "move"))
                $root.proto.GomokuMoveRecord.encode(message.move, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            if (message.nextTurn != null && Object.hasOwnProperty.call(message, "nextTurn"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.nextTurn);
            return writer;
        };

        /**
         * Encodes the specified GomokuMovePush message, length delimited. Does not implicitly {@link proto.GomokuMovePush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuMovePush
         * @static
         * @param {proto.IGomokuMovePush} message GomokuMovePush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMovePush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuMovePush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuMovePush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuMovePush} GomokuMovePush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMovePush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuMovePush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.roomId = reader.int64();
                        break;
                    }
                case 2: {
                        message.move = $root.proto.GomokuMoveRecord.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 3: {
                        message.nextTurn = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuMovePush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuMovePush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuMovePush} GomokuMovePush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMovePush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuMovePush message.
         * @function verify
         * @memberof proto.GomokuMovePush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuMovePush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (!$util.isInteger(message.roomId) && !(message.roomId && $util.isInteger(message.roomId.low) && $util.isInteger(message.roomId.high)))
                    return "roomId: integer|Long expected";
            if (message.move != null && Object.hasOwnProperty.call(message, "move")) {
                let error = $root.proto.GomokuMoveRecord.verify(message.move, long + 1);
                if (error)
                    return "move." + error;
            }
            if (message.nextTurn != null && Object.hasOwnProperty.call(message, "nextTurn"))
                switch (message.nextTurn) {
                default:
                    return "nextTurn: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            return null;
        };

        /**
         * Creates a GomokuMovePush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuMovePush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuMovePush} GomokuMovePush
         */
        GomokuMovePush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuMovePush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuMovePush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuMovePush();
            if (object.roomId != null)
                if ($util.Long)
                    message.roomId = $util.Long.fromValue(object.roomId, false);
                else if (typeof object.roomId === "string")
                    message.roomId = parseInt(object.roomId, 10);
                else if (typeof object.roomId === "number")
                    message.roomId = object.roomId;
                else if (typeof object.roomId === "object")
                    message.roomId = new $util.LongBits(object.roomId.low >>> 0, object.roomId.high >>> 0).toNumber();
            if (object.move != null) {
                if (!$util.isObject(object.move))
                    throw TypeError(".proto.GomokuMovePush.move: object expected");
                message.move = $root.proto.GomokuMoveRecord.fromObject(object.move, long + 1);
            }
            switch (object.nextTurn) {
            default:
                if (typeof object.nextTurn === "number") {
                    message.nextTurn = object.nextTurn;
                    break;
                }
                break;
            case "GomokuPieceNone":
            case 0:
                message.nextTurn = 0;
                break;
            case "GomokuPieceBlack":
            case 1:
                message.nextTurn = 1;
                break;
            case "GomokuPieceWhite":
            case 2:
                message.nextTurn = 2;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a GomokuMovePush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuMovePush
         * @static
         * @param {proto.GomokuMovePush} message GomokuMovePush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuMovePush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.roomId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.roomId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.move = null;
                object.nextTurn = options.enums === String ? "GomokuPieceNone" : 0;
            }
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.roomId = typeof message.roomId === "number" ? BigInt(message.roomId) : $util.Long.fromBits(message.roomId.low >>> 0, message.roomId.high >>> 0, false).toBigInt();
                else if (typeof message.roomId === "number")
                    object.roomId = options.longs === String ? String(message.roomId) : message.roomId;
                else
                    object.roomId = options.longs === String ? $util.Long.prototype.toString.call(message.roomId) : options.longs === Number ? new $util.LongBits(message.roomId.low >>> 0, message.roomId.high >>> 0).toNumber() : message.roomId;
            if (message.move != null && Object.hasOwnProperty.call(message, "move"))
                object.move = $root.proto.GomokuMoveRecord.toObject(message.move, options, q + 1);
            if (message.nextTurn != null && Object.hasOwnProperty.call(message, "nextTurn"))
                object.nextTurn = options.enums === String ? $root.proto.GomokuPieceColor[message.nextTurn] === undefined ? message.nextTurn : $root.proto.GomokuPieceColor[message.nextTurn] : message.nextTurn;
            return object;
        };

        /**
         * Converts this GomokuMovePush to JSON.
         * @function toJSON
         * @memberof proto.GomokuMovePush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuMovePush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuMovePush
         * @function getTypeUrl
         * @memberof proto.GomokuMovePush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuMovePush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuMovePush";
        };

        return GomokuMovePush;
    })();

    proto.GomokuDrawOfferPush = (function() {

        /**
         * Properties of a GomokuDrawOfferPush.
         * @memberof proto
         * @interface IGomokuDrawOfferPush
         * @property {number|Long|null} [roomId] GomokuDrawOfferPush roomId
         * @property {number|Long|null} [fromPlayerId] GomokuDrawOfferPush fromPlayerId
         * @property {string|null} [fromNickname] GomokuDrawOfferPush fromNickname
         */

        /**
         * Constructs a new GomokuDrawOfferPush.
         * @memberof proto
         * @classdesc Represents a GomokuDrawOfferPush.
         * @implements IGomokuDrawOfferPush
         * @constructor
         * @param {proto.IGomokuDrawOfferPush=} [properties] Properties to set
         */
        function GomokuDrawOfferPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuDrawOfferPush roomId.
         * @member {number|Long} roomId
         * @memberof proto.GomokuDrawOfferPush
         * @instance
         */
        GomokuDrawOfferPush.prototype.roomId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuDrawOfferPush fromPlayerId.
         * @member {number|Long} fromPlayerId
         * @memberof proto.GomokuDrawOfferPush
         * @instance
         */
        GomokuDrawOfferPush.prototype.fromPlayerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuDrawOfferPush fromNickname.
         * @member {string} fromNickname
         * @memberof proto.GomokuDrawOfferPush
         * @instance
         */
        GomokuDrawOfferPush.prototype.fromNickname = "";

        /**
         * Creates a new GomokuDrawOfferPush instance using the specified properties.
         * @function create
         * @memberof proto.GomokuDrawOfferPush
         * @static
         * @param {proto.IGomokuDrawOfferPush=} [properties] Properties to set
         * @returns {proto.GomokuDrawOfferPush} GomokuDrawOfferPush instance
         */
        GomokuDrawOfferPush.create = function create(properties) {
            return new GomokuDrawOfferPush(properties);
        };

        /**
         * Encodes the specified GomokuDrawOfferPush message. Does not implicitly {@link proto.GomokuDrawOfferPush.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuDrawOfferPush
         * @static
         * @param {proto.IGomokuDrawOfferPush} message GomokuDrawOfferPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuDrawOfferPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.roomId);
            if (message.fromPlayerId != null && Object.hasOwnProperty.call(message, "fromPlayerId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.fromPlayerId);
            if (message.fromNickname != null && Object.hasOwnProperty.call(message, "fromNickname"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.fromNickname);
            return writer;
        };

        /**
         * Encodes the specified GomokuDrawOfferPush message, length delimited. Does not implicitly {@link proto.GomokuDrawOfferPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuDrawOfferPush
         * @static
         * @param {proto.IGomokuDrawOfferPush} message GomokuDrawOfferPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuDrawOfferPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuDrawOfferPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuDrawOfferPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuDrawOfferPush} GomokuDrawOfferPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuDrawOfferPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuDrawOfferPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.roomId = reader.int64();
                        break;
                    }
                case 2: {
                        message.fromPlayerId = reader.int64();
                        break;
                    }
                case 3: {
                        message.fromNickname = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuDrawOfferPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuDrawOfferPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuDrawOfferPush} GomokuDrawOfferPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuDrawOfferPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuDrawOfferPush message.
         * @function verify
         * @memberof proto.GomokuDrawOfferPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuDrawOfferPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (!$util.isInteger(message.roomId) && !(message.roomId && $util.isInteger(message.roomId.low) && $util.isInteger(message.roomId.high)))
                    return "roomId: integer|Long expected";
            if (message.fromPlayerId != null && Object.hasOwnProperty.call(message, "fromPlayerId"))
                if (!$util.isInteger(message.fromPlayerId) && !(message.fromPlayerId && $util.isInteger(message.fromPlayerId.low) && $util.isInteger(message.fromPlayerId.high)))
                    return "fromPlayerId: integer|Long expected";
            if (message.fromNickname != null && Object.hasOwnProperty.call(message, "fromNickname"))
                if (!$util.isString(message.fromNickname))
                    return "fromNickname: string expected";
            return null;
        };

        /**
         * Creates a GomokuDrawOfferPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuDrawOfferPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuDrawOfferPush} GomokuDrawOfferPush
         */
        GomokuDrawOfferPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuDrawOfferPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuDrawOfferPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuDrawOfferPush();
            if (object.roomId != null)
                if ($util.Long)
                    message.roomId = $util.Long.fromValue(object.roomId, false);
                else if (typeof object.roomId === "string")
                    message.roomId = parseInt(object.roomId, 10);
                else if (typeof object.roomId === "number")
                    message.roomId = object.roomId;
                else if (typeof object.roomId === "object")
                    message.roomId = new $util.LongBits(object.roomId.low >>> 0, object.roomId.high >>> 0).toNumber();
            if (object.fromPlayerId != null)
                if ($util.Long)
                    message.fromPlayerId = $util.Long.fromValue(object.fromPlayerId, false);
                else if (typeof object.fromPlayerId === "string")
                    message.fromPlayerId = parseInt(object.fromPlayerId, 10);
                else if (typeof object.fromPlayerId === "number")
                    message.fromPlayerId = object.fromPlayerId;
                else if (typeof object.fromPlayerId === "object")
                    message.fromPlayerId = new $util.LongBits(object.fromPlayerId.low >>> 0, object.fromPlayerId.high >>> 0).toNumber();
            if (object.fromNickname != null)
                message.fromNickname = String(object.fromNickname);
            return message;
        };

        /**
         * Creates a plain object from a GomokuDrawOfferPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuDrawOfferPush
         * @static
         * @param {proto.GomokuDrawOfferPush} message GomokuDrawOfferPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuDrawOfferPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.roomId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.roomId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.fromPlayerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.fromPlayerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.fromNickname = "";
            }
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.roomId = typeof message.roomId === "number" ? BigInt(message.roomId) : $util.Long.fromBits(message.roomId.low >>> 0, message.roomId.high >>> 0, false).toBigInt();
                else if (typeof message.roomId === "number")
                    object.roomId = options.longs === String ? String(message.roomId) : message.roomId;
                else
                    object.roomId = options.longs === String ? $util.Long.prototype.toString.call(message.roomId) : options.longs === Number ? new $util.LongBits(message.roomId.low >>> 0, message.roomId.high >>> 0).toNumber() : message.roomId;
            if (message.fromPlayerId != null && Object.hasOwnProperty.call(message, "fromPlayerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.fromPlayerId = typeof message.fromPlayerId === "number" ? BigInt(message.fromPlayerId) : $util.Long.fromBits(message.fromPlayerId.low >>> 0, message.fromPlayerId.high >>> 0, false).toBigInt();
                else if (typeof message.fromPlayerId === "number")
                    object.fromPlayerId = options.longs === String ? String(message.fromPlayerId) : message.fromPlayerId;
                else
                    object.fromPlayerId = options.longs === String ? $util.Long.prototype.toString.call(message.fromPlayerId) : options.longs === Number ? new $util.LongBits(message.fromPlayerId.low >>> 0, message.fromPlayerId.high >>> 0).toNumber() : message.fromPlayerId;
            if (message.fromNickname != null && Object.hasOwnProperty.call(message, "fromNickname"))
                object.fromNickname = message.fromNickname;
            return object;
        };

        /**
         * Converts this GomokuDrawOfferPush to JSON.
         * @function toJSON
         * @memberof proto.GomokuDrawOfferPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuDrawOfferPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuDrawOfferPush
         * @function getTypeUrl
         * @memberof proto.GomokuDrawOfferPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuDrawOfferPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuDrawOfferPush";
        };

        return GomokuDrawOfferPush;
    })();

    proto.GomokuDrawResultPush = (function() {

        /**
         * Properties of a GomokuDrawResultPush.
         * @memberof proto
         * @interface IGomokuDrawResultPush
         * @property {number|Long|null} [roomId] GomokuDrawResultPush roomId
         * @property {boolean|null} [accepted] GomokuDrawResultPush accepted
         * @property {number|Long|null} [responderId] GomokuDrawResultPush responderId
         */

        /**
         * Constructs a new GomokuDrawResultPush.
         * @memberof proto
         * @classdesc Represents a GomokuDrawResultPush.
         * @implements IGomokuDrawResultPush
         * @constructor
         * @param {proto.IGomokuDrawResultPush=} [properties] Properties to set
         */
        function GomokuDrawResultPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuDrawResultPush roomId.
         * @member {number|Long} roomId
         * @memberof proto.GomokuDrawResultPush
         * @instance
         */
        GomokuDrawResultPush.prototype.roomId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuDrawResultPush accepted.
         * @member {boolean} accepted
         * @memberof proto.GomokuDrawResultPush
         * @instance
         */
        GomokuDrawResultPush.prototype.accepted = false;

        /**
         * GomokuDrawResultPush responderId.
         * @member {number|Long} responderId
         * @memberof proto.GomokuDrawResultPush
         * @instance
         */
        GomokuDrawResultPush.prototype.responderId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new GomokuDrawResultPush instance using the specified properties.
         * @function create
         * @memberof proto.GomokuDrawResultPush
         * @static
         * @param {proto.IGomokuDrawResultPush=} [properties] Properties to set
         * @returns {proto.GomokuDrawResultPush} GomokuDrawResultPush instance
         */
        GomokuDrawResultPush.create = function create(properties) {
            return new GomokuDrawResultPush(properties);
        };

        /**
         * Encodes the specified GomokuDrawResultPush message. Does not implicitly {@link proto.GomokuDrawResultPush.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuDrawResultPush
         * @static
         * @param {proto.IGomokuDrawResultPush} message GomokuDrawResultPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuDrawResultPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.roomId);
            if (message.accepted != null && Object.hasOwnProperty.call(message, "accepted"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.accepted);
            if (message.responderId != null && Object.hasOwnProperty.call(message, "responderId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.responderId);
            return writer;
        };

        /**
         * Encodes the specified GomokuDrawResultPush message, length delimited. Does not implicitly {@link proto.GomokuDrawResultPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuDrawResultPush
         * @static
         * @param {proto.IGomokuDrawResultPush} message GomokuDrawResultPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuDrawResultPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuDrawResultPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuDrawResultPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuDrawResultPush} GomokuDrawResultPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuDrawResultPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuDrawResultPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.roomId = reader.int64();
                        break;
                    }
                case 2: {
                        message.accepted = reader.bool();
                        break;
                    }
                case 3: {
                        message.responderId = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuDrawResultPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuDrawResultPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuDrawResultPush} GomokuDrawResultPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuDrawResultPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuDrawResultPush message.
         * @function verify
         * @memberof proto.GomokuDrawResultPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuDrawResultPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (!$util.isInteger(message.roomId) && !(message.roomId && $util.isInteger(message.roomId.low) && $util.isInteger(message.roomId.high)))
                    return "roomId: integer|Long expected";
            if (message.accepted != null && Object.hasOwnProperty.call(message, "accepted"))
                if (typeof message.accepted !== "boolean")
                    return "accepted: boolean expected";
            if (message.responderId != null && Object.hasOwnProperty.call(message, "responderId"))
                if (!$util.isInteger(message.responderId) && !(message.responderId && $util.isInteger(message.responderId.low) && $util.isInteger(message.responderId.high)))
                    return "responderId: integer|Long expected";
            return null;
        };

        /**
         * Creates a GomokuDrawResultPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuDrawResultPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuDrawResultPush} GomokuDrawResultPush
         */
        GomokuDrawResultPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuDrawResultPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuDrawResultPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuDrawResultPush();
            if (object.roomId != null)
                if ($util.Long)
                    message.roomId = $util.Long.fromValue(object.roomId, false);
                else if (typeof object.roomId === "string")
                    message.roomId = parseInt(object.roomId, 10);
                else if (typeof object.roomId === "number")
                    message.roomId = object.roomId;
                else if (typeof object.roomId === "object")
                    message.roomId = new $util.LongBits(object.roomId.low >>> 0, object.roomId.high >>> 0).toNumber();
            if (object.accepted != null)
                message.accepted = Boolean(object.accepted);
            if (object.responderId != null)
                if ($util.Long)
                    message.responderId = $util.Long.fromValue(object.responderId, false);
                else if (typeof object.responderId === "string")
                    message.responderId = parseInt(object.responderId, 10);
                else if (typeof object.responderId === "number")
                    message.responderId = object.responderId;
                else if (typeof object.responderId === "object")
                    message.responderId = new $util.LongBits(object.responderId.low >>> 0, object.responderId.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a GomokuDrawResultPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuDrawResultPush
         * @static
         * @param {proto.GomokuDrawResultPush} message GomokuDrawResultPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuDrawResultPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.roomId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.roomId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.accepted = false;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.responderId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.responderId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.roomId = typeof message.roomId === "number" ? BigInt(message.roomId) : $util.Long.fromBits(message.roomId.low >>> 0, message.roomId.high >>> 0, false).toBigInt();
                else if (typeof message.roomId === "number")
                    object.roomId = options.longs === String ? String(message.roomId) : message.roomId;
                else
                    object.roomId = options.longs === String ? $util.Long.prototype.toString.call(message.roomId) : options.longs === Number ? new $util.LongBits(message.roomId.low >>> 0, message.roomId.high >>> 0).toNumber() : message.roomId;
            if (message.accepted != null && Object.hasOwnProperty.call(message, "accepted"))
                object.accepted = message.accepted;
            if (message.responderId != null && Object.hasOwnProperty.call(message, "responderId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.responderId = typeof message.responderId === "number" ? BigInt(message.responderId) : $util.Long.fromBits(message.responderId.low >>> 0, message.responderId.high >>> 0, false).toBigInt();
                else if (typeof message.responderId === "number")
                    object.responderId = options.longs === String ? String(message.responderId) : message.responderId;
                else
                    object.responderId = options.longs === String ? $util.Long.prototype.toString.call(message.responderId) : options.longs === Number ? new $util.LongBits(message.responderId.low >>> 0, message.responderId.high >>> 0).toNumber() : message.responderId;
            return object;
        };

        /**
         * Converts this GomokuDrawResultPush to JSON.
         * @function toJSON
         * @memberof proto.GomokuDrawResultPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuDrawResultPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuDrawResultPush
         * @function getTypeUrl
         * @memberof proto.GomokuDrawResultPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuDrawResultPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuDrawResultPush";
        };

        return GomokuDrawResultPush;
    })();

    proto.GomokuGameOverPush = (function() {

        /**
         * Properties of a GomokuGameOverPush.
         * @memberof proto
         * @interface IGomokuGameOverPush
         * @property {number|Long|null} [roomId] GomokuGameOverPush roomId
         * @property {proto.GomokuPieceColor|null} [winnerColor] GomokuGameOverPush winnerColor
         * @property {number|Long|null} [winnerPlayerId] GomokuGameOverPush winnerPlayerId
         * @property {proto.GomokuGameOverReason|null} [reason] GomokuGameOverPush reason
         * @property {Array.<proto.IGomokuSettleDetail>|null} [details] GomokuGameOverPush details
         */

        /**
         * Constructs a new GomokuGameOverPush.
         * @memberof proto
         * @classdesc Represents a GomokuGameOverPush.
         * @implements IGomokuGameOverPush
         * @constructor
         * @param {proto.IGomokuGameOverPush=} [properties] Properties to set
         */
        function GomokuGameOverPush(properties) {
            this.details = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuGameOverPush roomId.
         * @member {number|Long} roomId
         * @memberof proto.GomokuGameOverPush
         * @instance
         */
        GomokuGameOverPush.prototype.roomId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuGameOverPush winnerColor.
         * @member {proto.GomokuPieceColor} winnerColor
         * @memberof proto.GomokuGameOverPush
         * @instance
         */
        GomokuGameOverPush.prototype.winnerColor = 0;

        /**
         * GomokuGameOverPush winnerPlayerId.
         * @member {number|Long} winnerPlayerId
         * @memberof proto.GomokuGameOverPush
         * @instance
         */
        GomokuGameOverPush.prototype.winnerPlayerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuGameOverPush reason.
         * @member {proto.GomokuGameOverReason} reason
         * @memberof proto.GomokuGameOverPush
         * @instance
         */
        GomokuGameOverPush.prototype.reason = 0;

        /**
         * GomokuGameOverPush details.
         * @member {Array.<proto.IGomokuSettleDetail>} details
         * @memberof proto.GomokuGameOverPush
         * @instance
         */
        GomokuGameOverPush.prototype.details = $util.emptyArray;

        /**
         * Creates a new GomokuGameOverPush instance using the specified properties.
         * @function create
         * @memberof proto.GomokuGameOverPush
         * @static
         * @param {proto.IGomokuGameOverPush=} [properties] Properties to set
         * @returns {proto.GomokuGameOverPush} GomokuGameOverPush instance
         */
        GomokuGameOverPush.create = function create(properties) {
            return new GomokuGameOverPush(properties);
        };

        /**
         * Encodes the specified GomokuGameOverPush message. Does not implicitly {@link proto.GomokuGameOverPush.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuGameOverPush
         * @static
         * @param {proto.IGomokuGameOverPush} message GomokuGameOverPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuGameOverPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.roomId);
            if (message.winnerColor != null && Object.hasOwnProperty.call(message, "winnerColor"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.winnerColor);
            if (message.winnerPlayerId != null && Object.hasOwnProperty.call(message, "winnerPlayerId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.winnerPlayerId);
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.reason);
            if (message.details != null && message.details.length)
                for (let i = 0; i < message.details.length; ++i)
                    $root.proto.GomokuSettleDetail.encode(message.details[i], writer.uint32(/* id 5, wireType 2 =*/42).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified GomokuGameOverPush message, length delimited. Does not implicitly {@link proto.GomokuGameOverPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuGameOverPush
         * @static
         * @param {proto.IGomokuGameOverPush} message GomokuGameOverPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuGameOverPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuGameOverPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuGameOverPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuGameOverPush} GomokuGameOverPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuGameOverPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuGameOverPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.roomId = reader.int64();
                        break;
                    }
                case 2: {
                        message.winnerColor = reader.int32();
                        break;
                    }
                case 3: {
                        message.winnerPlayerId = reader.int64();
                        break;
                    }
                case 4: {
                        message.reason = reader.int32();
                        break;
                    }
                case 5: {
                        if (!(message.details && message.details.length))
                            message.details = [];
                        message.details.push($root.proto.GomokuSettleDetail.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuGameOverPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuGameOverPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuGameOverPush} GomokuGameOverPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuGameOverPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuGameOverPush message.
         * @function verify
         * @memberof proto.GomokuGameOverPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuGameOverPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (!$util.isInteger(message.roomId) && !(message.roomId && $util.isInteger(message.roomId.low) && $util.isInteger(message.roomId.high)))
                    return "roomId: integer|Long expected";
            if (message.winnerColor != null && Object.hasOwnProperty.call(message, "winnerColor"))
                switch (message.winnerColor) {
                default:
                    return "winnerColor: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.winnerPlayerId != null && Object.hasOwnProperty.call(message, "winnerPlayerId"))
                if (!$util.isInteger(message.winnerPlayerId) && !(message.winnerPlayerId && $util.isInteger(message.winnerPlayerId.low) && $util.isInteger(message.winnerPlayerId.high)))
                    return "winnerPlayerId: integer|Long expected";
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                switch (message.reason) {
                default:
                    return "reason: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                    break;
                }
            if (message.details != null && Object.hasOwnProperty.call(message, "details")) {
                if (!Array.isArray(message.details))
                    return "details: array expected";
                for (let i = 0; i < message.details.length; ++i) {
                    let error = $root.proto.GomokuSettleDetail.verify(message.details[i], long + 1);
                    if (error)
                        return "details." + error;
                }
            }
            return null;
        };

        /**
         * Creates a GomokuGameOverPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuGameOverPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuGameOverPush} GomokuGameOverPush
         */
        GomokuGameOverPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuGameOverPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuGameOverPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuGameOverPush();
            if (object.roomId != null)
                if ($util.Long)
                    message.roomId = $util.Long.fromValue(object.roomId, false);
                else if (typeof object.roomId === "string")
                    message.roomId = parseInt(object.roomId, 10);
                else if (typeof object.roomId === "number")
                    message.roomId = object.roomId;
                else if (typeof object.roomId === "object")
                    message.roomId = new $util.LongBits(object.roomId.low >>> 0, object.roomId.high >>> 0).toNumber();
            switch (object.winnerColor) {
            default:
                if (typeof object.winnerColor === "number") {
                    message.winnerColor = object.winnerColor;
                    break;
                }
                break;
            case "GomokuPieceNone":
            case 0:
                message.winnerColor = 0;
                break;
            case "GomokuPieceBlack":
            case 1:
                message.winnerColor = 1;
                break;
            case "GomokuPieceWhite":
            case 2:
                message.winnerColor = 2;
                break;
            }
            if (object.winnerPlayerId != null)
                if ($util.Long)
                    message.winnerPlayerId = $util.Long.fromValue(object.winnerPlayerId, false);
                else if (typeof object.winnerPlayerId === "string")
                    message.winnerPlayerId = parseInt(object.winnerPlayerId, 10);
                else if (typeof object.winnerPlayerId === "number")
                    message.winnerPlayerId = object.winnerPlayerId;
                else if (typeof object.winnerPlayerId === "object")
                    message.winnerPlayerId = new $util.LongBits(object.winnerPlayerId.low >>> 0, object.winnerPlayerId.high >>> 0).toNumber();
            switch (object.reason) {
            default:
                if (typeof object.reason === "number") {
                    message.reason = object.reason;
                    break;
                }
                break;
            case "GomokuGameOverNone":
            case 0:
                message.reason = 0;
                break;
            case "GomokuGameOverFiveInRow":
            case 1:
                message.reason = 1;
                break;
            case "GomokuGameOverResign":
            case 2:
                message.reason = 2;
                break;
            case "GomokuGameOverDrawAgree":
            case 3:
                message.reason = 3;
                break;
            case "GomokuGameOverBoardFull":
            case 4:
                message.reason = 4;
                break;
            }
            if (object.details) {
                if (!Array.isArray(object.details))
                    throw TypeError(".proto.GomokuGameOverPush.details: array expected");
                message.details = [];
                for (let i = 0; i < object.details.length; ++i) {
                    if (!$util.isObject(object.details[i]))
                        throw TypeError(".proto.GomokuGameOverPush.details: object expected");
                    message.details[i] = $root.proto.GomokuSettleDetail.fromObject(object.details[i], long + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a GomokuGameOverPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuGameOverPush
         * @static
         * @param {proto.GomokuGameOverPush} message GomokuGameOverPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuGameOverPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.details = [];
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.roomId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.roomId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.winnerColor = options.enums === String ? "GomokuPieceNone" : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.winnerPlayerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.winnerPlayerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.reason = options.enums === String ? "GomokuGameOverNone" : 0;
            }
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.roomId = typeof message.roomId === "number" ? BigInt(message.roomId) : $util.Long.fromBits(message.roomId.low >>> 0, message.roomId.high >>> 0, false).toBigInt();
                else if (typeof message.roomId === "number")
                    object.roomId = options.longs === String ? String(message.roomId) : message.roomId;
                else
                    object.roomId = options.longs === String ? $util.Long.prototype.toString.call(message.roomId) : options.longs === Number ? new $util.LongBits(message.roomId.low >>> 0, message.roomId.high >>> 0).toNumber() : message.roomId;
            if (message.winnerColor != null && Object.hasOwnProperty.call(message, "winnerColor"))
                object.winnerColor = options.enums === String ? $root.proto.GomokuPieceColor[message.winnerColor] === undefined ? message.winnerColor : $root.proto.GomokuPieceColor[message.winnerColor] : message.winnerColor;
            if (message.winnerPlayerId != null && Object.hasOwnProperty.call(message, "winnerPlayerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.winnerPlayerId = typeof message.winnerPlayerId === "number" ? BigInt(message.winnerPlayerId) : $util.Long.fromBits(message.winnerPlayerId.low >>> 0, message.winnerPlayerId.high >>> 0, false).toBigInt();
                else if (typeof message.winnerPlayerId === "number")
                    object.winnerPlayerId = options.longs === String ? String(message.winnerPlayerId) : message.winnerPlayerId;
                else
                    object.winnerPlayerId = options.longs === String ? $util.Long.prototype.toString.call(message.winnerPlayerId) : options.longs === Number ? new $util.LongBits(message.winnerPlayerId.low >>> 0, message.winnerPlayerId.high >>> 0).toNumber() : message.winnerPlayerId;
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                object.reason = options.enums === String ? $root.proto.GomokuGameOverReason[message.reason] === undefined ? message.reason : $root.proto.GomokuGameOverReason[message.reason] : message.reason;
            if (message.details && message.details.length) {
                object.details = [];
                for (let j = 0; j < message.details.length; ++j)
                    object.details[j] = $root.proto.GomokuSettleDetail.toObject(message.details[j], options, q + 1);
            }
            return object;
        };

        /**
         * Converts this GomokuGameOverPush to JSON.
         * @function toJSON
         * @memberof proto.GomokuGameOverPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuGameOverPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuGameOverPush
         * @function getTypeUrl
         * @memberof proto.GomokuGameOverPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuGameOverPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuGameOverPush";
        };

        return GomokuGameOverPush;
    })();

    proto.GomokuPlayerStatusPush = (function() {

        /**
         * Properties of a GomokuPlayerStatusPush.
         * @memberof proto
         * @interface IGomokuPlayerStatusPush
         * @property {number|Long|null} [roomId] GomokuPlayerStatusPush roomId
         * @property {number|Long|null} [playerId] GomokuPlayerStatusPush playerId
         * @property {boolean|null} [online] GomokuPlayerStatusPush online
         */

        /**
         * Constructs a new GomokuPlayerStatusPush.
         * @memberof proto
         * @classdesc Represents a GomokuPlayerStatusPush.
         * @implements IGomokuPlayerStatusPush
         * @constructor
         * @param {proto.IGomokuPlayerStatusPush=} [properties] Properties to set
         */
        function GomokuPlayerStatusPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuPlayerStatusPush roomId.
         * @member {number|Long} roomId
         * @memberof proto.GomokuPlayerStatusPush
         * @instance
         */
        GomokuPlayerStatusPush.prototype.roomId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuPlayerStatusPush playerId.
         * @member {number|Long} playerId
         * @memberof proto.GomokuPlayerStatusPush
         * @instance
         */
        GomokuPlayerStatusPush.prototype.playerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuPlayerStatusPush online.
         * @member {boolean} online
         * @memberof proto.GomokuPlayerStatusPush
         * @instance
         */
        GomokuPlayerStatusPush.prototype.online = false;

        /**
         * Creates a new GomokuPlayerStatusPush instance using the specified properties.
         * @function create
         * @memberof proto.GomokuPlayerStatusPush
         * @static
         * @param {proto.IGomokuPlayerStatusPush=} [properties] Properties to set
         * @returns {proto.GomokuPlayerStatusPush} GomokuPlayerStatusPush instance
         */
        GomokuPlayerStatusPush.create = function create(properties) {
            return new GomokuPlayerStatusPush(properties);
        };

        /**
         * Encodes the specified GomokuPlayerStatusPush message. Does not implicitly {@link proto.GomokuPlayerStatusPush.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuPlayerStatusPush
         * @static
         * @param {proto.IGomokuPlayerStatusPush} message GomokuPlayerStatusPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuPlayerStatusPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.roomId);
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.playerId);
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.online);
            return writer;
        };

        /**
         * Encodes the specified GomokuPlayerStatusPush message, length delimited. Does not implicitly {@link proto.GomokuPlayerStatusPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuPlayerStatusPush
         * @static
         * @param {proto.IGomokuPlayerStatusPush} message GomokuPlayerStatusPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuPlayerStatusPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuPlayerStatusPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuPlayerStatusPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuPlayerStatusPush} GomokuPlayerStatusPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuPlayerStatusPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuPlayerStatusPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.roomId = reader.int64();
                        break;
                    }
                case 2: {
                        message.playerId = reader.int64();
                        break;
                    }
                case 3: {
                        message.online = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuPlayerStatusPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuPlayerStatusPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuPlayerStatusPush} GomokuPlayerStatusPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuPlayerStatusPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuPlayerStatusPush message.
         * @function verify
         * @memberof proto.GomokuPlayerStatusPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuPlayerStatusPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (!$util.isInteger(message.roomId) && !(message.roomId && $util.isInteger(message.roomId.low) && $util.isInteger(message.roomId.high)))
                    return "roomId: integer|Long expected";
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (!$util.isInteger(message.playerId) && !(message.playerId && $util.isInteger(message.playerId.low) && $util.isInteger(message.playerId.high)))
                    return "playerId: integer|Long expected";
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                if (typeof message.online !== "boolean")
                    return "online: boolean expected";
            return null;
        };

        /**
         * Creates a GomokuPlayerStatusPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuPlayerStatusPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuPlayerStatusPush} GomokuPlayerStatusPush
         */
        GomokuPlayerStatusPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuPlayerStatusPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuPlayerStatusPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuPlayerStatusPush();
            if (object.roomId != null)
                if ($util.Long)
                    message.roomId = $util.Long.fromValue(object.roomId, false);
                else if (typeof object.roomId === "string")
                    message.roomId = parseInt(object.roomId, 10);
                else if (typeof object.roomId === "number")
                    message.roomId = object.roomId;
                else if (typeof object.roomId === "object")
                    message.roomId = new $util.LongBits(object.roomId.low >>> 0, object.roomId.high >>> 0).toNumber();
            if (object.playerId != null)
                if ($util.Long)
                    message.playerId = $util.Long.fromValue(object.playerId, false);
                else if (typeof object.playerId === "string")
                    message.playerId = parseInt(object.playerId, 10);
                else if (typeof object.playerId === "number")
                    message.playerId = object.playerId;
                else if (typeof object.playerId === "object")
                    message.playerId = new $util.LongBits(object.playerId.low >>> 0, object.playerId.high >>> 0).toNumber();
            if (object.online != null)
                message.online = Boolean(object.online);
            return message;
        };

        /**
         * Creates a plain object from a GomokuPlayerStatusPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuPlayerStatusPush
         * @static
         * @param {proto.GomokuPlayerStatusPush} message GomokuPlayerStatusPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuPlayerStatusPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.roomId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.roomId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.playerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.playerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.online = false;
            }
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.roomId = typeof message.roomId === "number" ? BigInt(message.roomId) : $util.Long.fromBits(message.roomId.low >>> 0, message.roomId.high >>> 0, false).toBigInt();
                else if (typeof message.roomId === "number")
                    object.roomId = options.longs === String ? String(message.roomId) : message.roomId;
                else
                    object.roomId = options.longs === String ? $util.Long.prototype.toString.call(message.roomId) : options.longs === Number ? new $util.LongBits(message.roomId.low >>> 0, message.roomId.high >>> 0).toNumber() : message.roomId;
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.playerId = typeof message.playerId === "number" ? BigInt(message.playerId) : $util.Long.fromBits(message.playerId.low >>> 0, message.playerId.high >>> 0, false).toBigInt();
                else if (typeof message.playerId === "number")
                    object.playerId = options.longs === String ? String(message.playerId) : message.playerId;
                else
                    object.playerId = options.longs === String ? $util.Long.prototype.toString.call(message.playerId) : options.longs === Number ? new $util.LongBits(message.playerId.low >>> 0, message.playerId.high >>> 0).toNumber() : message.playerId;
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                object.online = message.online;
            return object;
        };

        /**
         * Converts this GomokuPlayerStatusPush to JSON.
         * @function toJSON
         * @memberof proto.GomokuPlayerStatusPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuPlayerStatusPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuPlayerStatusPush
         * @function getTypeUrl
         * @memberof proto.GomokuPlayerStatusPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuPlayerStatusPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuPlayerStatusPush";
        };

        return GomokuPlayerStatusPush;
    })();

    /**
     * GomokuPieceColor enum.
     * @name proto.GomokuPieceColor
     * @enum {number}
     * @property {number} GomokuPieceNone=0 GomokuPieceNone value
     * @property {number} GomokuPieceBlack=1 GomokuPieceBlack value
     * @property {number} GomokuPieceWhite=2 GomokuPieceWhite value
     */
    proto.GomokuPieceColor = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "GomokuPieceNone"] = 0;
        values[valuesById[1] = "GomokuPieceBlack"] = 1;
        values[valuesById[2] = "GomokuPieceWhite"] = 2;
        return values;
    })();

    /**
     * GomokuGameOverReason enum.
     * @name proto.GomokuGameOverReason
     * @enum {number}
     * @property {number} GomokuGameOverNone=0 GomokuGameOverNone value
     * @property {number} GomokuGameOverFiveInRow=1 GomokuGameOverFiveInRow value
     * @property {number} GomokuGameOverResign=2 GomokuGameOverResign value
     * @property {number} GomokuGameOverDrawAgree=3 GomokuGameOverDrawAgree value
     * @property {number} GomokuGameOverBoardFull=4 GomokuGameOverBoardFull value
     */
    proto.GomokuGameOverReason = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "GomokuGameOverNone"] = 0;
        values[valuesById[1] = "GomokuGameOverFiveInRow"] = 1;
        values[valuesById[2] = "GomokuGameOverResign"] = 2;
        values[valuesById[3] = "GomokuGameOverDrawAgree"] = 3;
        values[valuesById[4] = "GomokuGameOverBoardFull"] = 4;
        return values;
    })();

    proto.GomokuRoomPlayerInfo = (function() {

        /**
         * Properties of a GomokuRoomPlayerInfo.
         * @memberof proto
         * @interface IGomokuRoomPlayerInfo
         * @property {proto.IPlayerBrief|null} [brief] GomokuRoomPlayerInfo brief
         * @property {proto.GomokuPieceColor|null} [color] GomokuRoomPlayerInfo color
         * @property {boolean|null} [online] GomokuRoomPlayerInfo online
         */

        /**
         * Constructs a new GomokuRoomPlayerInfo.
         * @memberof proto
         * @classdesc Represents a GomokuRoomPlayerInfo.
         * @implements IGomokuRoomPlayerInfo
         * @constructor
         * @param {proto.IGomokuRoomPlayerInfo=} [properties] Properties to set
         */
        function GomokuRoomPlayerInfo(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuRoomPlayerInfo brief.
         * @member {proto.IPlayerBrief|null|undefined} brief
         * @memberof proto.GomokuRoomPlayerInfo
         * @instance
         */
        GomokuRoomPlayerInfo.prototype.brief = null;

        /**
         * GomokuRoomPlayerInfo color.
         * @member {proto.GomokuPieceColor} color
         * @memberof proto.GomokuRoomPlayerInfo
         * @instance
         */
        GomokuRoomPlayerInfo.prototype.color = 0;

        /**
         * GomokuRoomPlayerInfo online.
         * @member {boolean} online
         * @memberof proto.GomokuRoomPlayerInfo
         * @instance
         */
        GomokuRoomPlayerInfo.prototype.online = false;

        /**
         * Creates a new GomokuRoomPlayerInfo instance using the specified properties.
         * @function create
         * @memberof proto.GomokuRoomPlayerInfo
         * @static
         * @param {proto.IGomokuRoomPlayerInfo=} [properties] Properties to set
         * @returns {proto.GomokuRoomPlayerInfo} GomokuRoomPlayerInfo instance
         */
        GomokuRoomPlayerInfo.create = function create(properties) {
            return new GomokuRoomPlayerInfo(properties);
        };

        /**
         * Encodes the specified GomokuRoomPlayerInfo message. Does not implicitly {@link proto.GomokuRoomPlayerInfo.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuRoomPlayerInfo
         * @static
         * @param {proto.IGomokuRoomPlayerInfo} message GomokuRoomPlayerInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuRoomPlayerInfo.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.brief != null && Object.hasOwnProperty.call(message, "brief"))
                $root.proto.PlayerBrief.encode(message.brief, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            if (message.color != null && Object.hasOwnProperty.call(message, "color"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.color);
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.online);
            return writer;
        };

        /**
         * Encodes the specified GomokuRoomPlayerInfo message, length delimited. Does not implicitly {@link proto.GomokuRoomPlayerInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuRoomPlayerInfo
         * @static
         * @param {proto.IGomokuRoomPlayerInfo} message GomokuRoomPlayerInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuRoomPlayerInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuRoomPlayerInfo message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuRoomPlayerInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuRoomPlayerInfo} GomokuRoomPlayerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuRoomPlayerInfo.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuRoomPlayerInfo();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.brief = $root.proto.PlayerBrief.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 2: {
                        message.color = reader.int32();
                        break;
                    }
                case 3: {
                        message.online = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuRoomPlayerInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuRoomPlayerInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuRoomPlayerInfo} GomokuRoomPlayerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuRoomPlayerInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuRoomPlayerInfo message.
         * @function verify
         * @memberof proto.GomokuRoomPlayerInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuRoomPlayerInfo.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.brief != null && Object.hasOwnProperty.call(message, "brief")) {
                let error = $root.proto.PlayerBrief.verify(message.brief, long + 1);
                if (error)
                    return "brief." + error;
            }
            if (message.color != null && Object.hasOwnProperty.call(message, "color"))
                switch (message.color) {
                default:
                    return "color: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                if (typeof message.online !== "boolean")
                    return "online: boolean expected";
            return null;
        };

        /**
         * Creates a GomokuRoomPlayerInfo message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuRoomPlayerInfo
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuRoomPlayerInfo} GomokuRoomPlayerInfo
         */
        GomokuRoomPlayerInfo.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuRoomPlayerInfo)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuRoomPlayerInfo: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuRoomPlayerInfo();
            if (object.brief != null) {
                if (!$util.isObject(object.brief))
                    throw TypeError(".proto.GomokuRoomPlayerInfo.brief: object expected");
                message.brief = $root.proto.PlayerBrief.fromObject(object.brief, long + 1);
            }
            switch (object.color) {
            default:
                if (typeof object.color === "number") {
                    message.color = object.color;
                    break;
                }
                break;
            case "GomokuPieceNone":
            case 0:
                message.color = 0;
                break;
            case "GomokuPieceBlack":
            case 1:
                message.color = 1;
                break;
            case "GomokuPieceWhite":
            case 2:
                message.color = 2;
                break;
            }
            if (object.online != null)
                message.online = Boolean(object.online);
            return message;
        };

        /**
         * Creates a plain object from a GomokuRoomPlayerInfo message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuRoomPlayerInfo
         * @static
         * @param {proto.GomokuRoomPlayerInfo} message GomokuRoomPlayerInfo
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuRoomPlayerInfo.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.brief = null;
                object.color = options.enums === String ? "GomokuPieceNone" : 0;
                object.online = false;
            }
            if (message.brief != null && Object.hasOwnProperty.call(message, "brief"))
                object.brief = $root.proto.PlayerBrief.toObject(message.brief, options, q + 1);
            if (message.color != null && Object.hasOwnProperty.call(message, "color"))
                object.color = options.enums === String ? $root.proto.GomokuPieceColor[message.color] === undefined ? message.color : $root.proto.GomokuPieceColor[message.color] : message.color;
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                object.online = message.online;
            return object;
        };

        /**
         * Converts this GomokuRoomPlayerInfo to JSON.
         * @function toJSON
         * @memberof proto.GomokuRoomPlayerInfo
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuRoomPlayerInfo.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuRoomPlayerInfo
         * @function getTypeUrl
         * @memberof proto.GomokuRoomPlayerInfo
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuRoomPlayerInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuRoomPlayerInfo";
        };

        return GomokuRoomPlayerInfo;
    })();

    proto.GomokuMoveRecord = (function() {

        /**
         * Properties of a GomokuMoveRecord.
         * @memberof proto
         * @interface IGomokuMoveRecord
         * @property {number|null} [step] GomokuMoveRecord step
         * @property {number|null} [x] GomokuMoveRecord x
         * @property {number|null} [y] GomokuMoveRecord y
         * @property {proto.GomokuPieceColor|null} [color] GomokuMoveRecord color
         * @property {number|Long|null} [playerId] GomokuMoveRecord playerId
         * @property {number|Long|null} [timestamp] GomokuMoveRecord timestamp
         */

        /**
         * Constructs a new GomokuMoveRecord.
         * @memberof proto
         * @classdesc Represents a GomokuMoveRecord.
         * @implements IGomokuMoveRecord
         * @constructor
         * @param {proto.IGomokuMoveRecord=} [properties] Properties to set
         */
        function GomokuMoveRecord(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuMoveRecord step.
         * @member {number} step
         * @memberof proto.GomokuMoveRecord
         * @instance
         */
        GomokuMoveRecord.prototype.step = 0;

        /**
         * GomokuMoveRecord x.
         * @member {number} x
         * @memberof proto.GomokuMoveRecord
         * @instance
         */
        GomokuMoveRecord.prototype.x = 0;

        /**
         * GomokuMoveRecord y.
         * @member {number} y
         * @memberof proto.GomokuMoveRecord
         * @instance
         */
        GomokuMoveRecord.prototype.y = 0;

        /**
         * GomokuMoveRecord color.
         * @member {proto.GomokuPieceColor} color
         * @memberof proto.GomokuMoveRecord
         * @instance
         */
        GomokuMoveRecord.prototype.color = 0;

        /**
         * GomokuMoveRecord playerId.
         * @member {number|Long} playerId
         * @memberof proto.GomokuMoveRecord
         * @instance
         */
        GomokuMoveRecord.prototype.playerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuMoveRecord timestamp.
         * @member {number|Long} timestamp
         * @memberof proto.GomokuMoveRecord
         * @instance
         */
        GomokuMoveRecord.prototype.timestamp = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new GomokuMoveRecord instance using the specified properties.
         * @function create
         * @memberof proto.GomokuMoveRecord
         * @static
         * @param {proto.IGomokuMoveRecord=} [properties] Properties to set
         * @returns {proto.GomokuMoveRecord} GomokuMoveRecord instance
         */
        GomokuMoveRecord.create = function create(properties) {
            return new GomokuMoveRecord(properties);
        };

        /**
         * Encodes the specified GomokuMoveRecord message. Does not implicitly {@link proto.GomokuMoveRecord.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuMoveRecord
         * @static
         * @param {proto.IGomokuMoveRecord} message GomokuMoveRecord message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMoveRecord.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.step != null && Object.hasOwnProperty.call(message, "step"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.step);
            if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.x);
            if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.y);
            if (message.color != null && Object.hasOwnProperty.call(message, "color"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.color);
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.playerId);
            if (message.timestamp != null && Object.hasOwnProperty.call(message, "timestamp"))
                writer.uint32(/* id 6, wireType 0 =*/48).int64(message.timestamp);
            return writer;
        };

        /**
         * Encodes the specified GomokuMoveRecord message, length delimited. Does not implicitly {@link proto.GomokuMoveRecord.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuMoveRecord
         * @static
         * @param {proto.IGomokuMoveRecord} message GomokuMoveRecord message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuMoveRecord.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuMoveRecord message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuMoveRecord
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuMoveRecord} GomokuMoveRecord
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMoveRecord.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuMoveRecord();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.step = reader.int32();
                        break;
                    }
                case 2: {
                        message.x = reader.int32();
                        break;
                    }
                case 3: {
                        message.y = reader.int32();
                        break;
                    }
                case 4: {
                        message.color = reader.int32();
                        break;
                    }
                case 5: {
                        message.playerId = reader.int64();
                        break;
                    }
                case 6: {
                        message.timestamp = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuMoveRecord message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuMoveRecord
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuMoveRecord} GomokuMoveRecord
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuMoveRecord.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuMoveRecord message.
         * @function verify
         * @memberof proto.GomokuMoveRecord
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuMoveRecord.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.step != null && Object.hasOwnProperty.call(message, "step"))
                if (!$util.isInteger(message.step))
                    return "step: integer expected";
            if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                if (!$util.isInteger(message.x))
                    return "x: integer expected";
            if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                if (!$util.isInteger(message.y))
                    return "y: integer expected";
            if (message.color != null && Object.hasOwnProperty.call(message, "color"))
                switch (message.color) {
                default:
                    return "color: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (!$util.isInteger(message.playerId) && !(message.playerId && $util.isInteger(message.playerId.low) && $util.isInteger(message.playerId.high)))
                    return "playerId: integer|Long expected";
            if (message.timestamp != null && Object.hasOwnProperty.call(message, "timestamp"))
                if (!$util.isInteger(message.timestamp) && !(message.timestamp && $util.isInteger(message.timestamp.low) && $util.isInteger(message.timestamp.high)))
                    return "timestamp: integer|Long expected";
            return null;
        };

        /**
         * Creates a GomokuMoveRecord message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuMoveRecord
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuMoveRecord} GomokuMoveRecord
         */
        GomokuMoveRecord.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuMoveRecord)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuMoveRecord: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuMoveRecord();
            if (object.step != null)
                message.step = object.step | 0;
            if (object.x != null)
                message.x = object.x | 0;
            if (object.y != null)
                message.y = object.y | 0;
            switch (object.color) {
            default:
                if (typeof object.color === "number") {
                    message.color = object.color;
                    break;
                }
                break;
            case "GomokuPieceNone":
            case 0:
                message.color = 0;
                break;
            case "GomokuPieceBlack":
            case 1:
                message.color = 1;
                break;
            case "GomokuPieceWhite":
            case 2:
                message.color = 2;
                break;
            }
            if (object.playerId != null)
                if ($util.Long)
                    message.playerId = $util.Long.fromValue(object.playerId, false);
                else if (typeof object.playerId === "string")
                    message.playerId = parseInt(object.playerId, 10);
                else if (typeof object.playerId === "number")
                    message.playerId = object.playerId;
                else if (typeof object.playerId === "object")
                    message.playerId = new $util.LongBits(object.playerId.low >>> 0, object.playerId.high >>> 0).toNumber();
            if (object.timestamp != null)
                if ($util.Long)
                    message.timestamp = $util.Long.fromValue(object.timestamp, false);
                else if (typeof object.timestamp === "string")
                    message.timestamp = parseInt(object.timestamp, 10);
                else if (typeof object.timestamp === "number")
                    message.timestamp = object.timestamp;
                else if (typeof object.timestamp === "object")
                    message.timestamp = new $util.LongBits(object.timestamp.low >>> 0, object.timestamp.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a GomokuMoveRecord message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuMoveRecord
         * @static
         * @param {proto.GomokuMoveRecord} message GomokuMoveRecord
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuMoveRecord.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.step = 0;
                object.x = 0;
                object.y = 0;
                object.color = options.enums === String ? "GomokuPieceNone" : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.playerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.playerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.timestamp = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.timestamp = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.step != null && Object.hasOwnProperty.call(message, "step"))
                object.step = message.step;
            if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                object.x = message.x;
            if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                object.y = message.y;
            if (message.color != null && Object.hasOwnProperty.call(message, "color"))
                object.color = options.enums === String ? $root.proto.GomokuPieceColor[message.color] === undefined ? message.color : $root.proto.GomokuPieceColor[message.color] : message.color;
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.playerId = typeof message.playerId === "number" ? BigInt(message.playerId) : $util.Long.fromBits(message.playerId.low >>> 0, message.playerId.high >>> 0, false).toBigInt();
                else if (typeof message.playerId === "number")
                    object.playerId = options.longs === String ? String(message.playerId) : message.playerId;
                else
                    object.playerId = options.longs === String ? $util.Long.prototype.toString.call(message.playerId) : options.longs === Number ? new $util.LongBits(message.playerId.low >>> 0, message.playerId.high >>> 0).toNumber() : message.playerId;
            if (message.timestamp != null && Object.hasOwnProperty.call(message, "timestamp"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.timestamp = typeof message.timestamp === "number" ? BigInt(message.timestamp) : $util.Long.fromBits(message.timestamp.low >>> 0, message.timestamp.high >>> 0, false).toBigInt();
                else if (typeof message.timestamp === "number")
                    object.timestamp = options.longs === String ? String(message.timestamp) : message.timestamp;
                else
                    object.timestamp = options.longs === String ? $util.Long.prototype.toString.call(message.timestamp) : options.longs === Number ? new $util.LongBits(message.timestamp.low >>> 0, message.timestamp.high >>> 0).toNumber() : message.timestamp;
            return object;
        };

        /**
         * Converts this GomokuMoveRecord to JSON.
         * @function toJSON
         * @memberof proto.GomokuMoveRecord
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuMoveRecord.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuMoveRecord
         * @function getTypeUrl
         * @memberof proto.GomokuMoveRecord
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuMoveRecord.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuMoveRecord";
        };

        return GomokuMoveRecord;
    })();

    proto.GomokuSettleDetail = (function() {

        /**
         * Properties of a GomokuSettleDetail.
         * @memberof proto
         * @interface IGomokuSettleDetail
         * @property {number|Long|null} [playerId] GomokuSettleDetail playerId
         * @property {string|null} [nickname] GomokuSettleDetail nickname
         * @property {proto.GomokuPieceColor|null} [color] GomokuSettleDetail color
         * @property {number|Long|null} [beansDelta] GomokuSettleDetail beansDelta
         * @property {number|Long|null} [newBeans] GomokuSettleDetail newBeans
         * @property {number|null} [scoreDelta] GomokuSettleDetail scoreDelta
         * @property {number|null} [newScore] GomokuSettleDetail newScore
         */

        /**
         * Constructs a new GomokuSettleDetail.
         * @memberof proto
         * @classdesc Represents a GomokuSettleDetail.
         * @implements IGomokuSettleDetail
         * @constructor
         * @param {proto.IGomokuSettleDetail=} [properties] Properties to set
         */
        function GomokuSettleDetail(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuSettleDetail playerId.
         * @member {number|Long} playerId
         * @memberof proto.GomokuSettleDetail
         * @instance
         */
        GomokuSettleDetail.prototype.playerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuSettleDetail nickname.
         * @member {string} nickname
         * @memberof proto.GomokuSettleDetail
         * @instance
         */
        GomokuSettleDetail.prototype.nickname = "";

        /**
         * GomokuSettleDetail color.
         * @member {proto.GomokuPieceColor} color
         * @memberof proto.GomokuSettleDetail
         * @instance
         */
        GomokuSettleDetail.prototype.color = 0;

        /**
         * GomokuSettleDetail beansDelta.
         * @member {number|Long} beansDelta
         * @memberof proto.GomokuSettleDetail
         * @instance
         */
        GomokuSettleDetail.prototype.beansDelta = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuSettleDetail newBeans.
         * @member {number|Long} newBeans
         * @memberof proto.GomokuSettleDetail
         * @instance
         */
        GomokuSettleDetail.prototype.newBeans = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuSettleDetail scoreDelta.
         * @member {number} scoreDelta
         * @memberof proto.GomokuSettleDetail
         * @instance
         */
        GomokuSettleDetail.prototype.scoreDelta = 0;

        /**
         * GomokuSettleDetail newScore.
         * @member {number} newScore
         * @memberof proto.GomokuSettleDetail
         * @instance
         */
        GomokuSettleDetail.prototype.newScore = 0;

        /**
         * Creates a new GomokuSettleDetail instance using the specified properties.
         * @function create
         * @memberof proto.GomokuSettleDetail
         * @static
         * @param {proto.IGomokuSettleDetail=} [properties] Properties to set
         * @returns {proto.GomokuSettleDetail} GomokuSettleDetail instance
         */
        GomokuSettleDetail.create = function create(properties) {
            return new GomokuSettleDetail(properties);
        };

        /**
         * Encodes the specified GomokuSettleDetail message. Does not implicitly {@link proto.GomokuSettleDetail.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuSettleDetail
         * @static
         * @param {proto.IGomokuSettleDetail} message GomokuSettleDetail message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuSettleDetail.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.playerId);
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.nickname);
            if (message.color != null && Object.hasOwnProperty.call(message, "color"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.color);
            if (message.beansDelta != null && Object.hasOwnProperty.call(message, "beansDelta"))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.beansDelta);
            if (message.newBeans != null && Object.hasOwnProperty.call(message, "newBeans"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.newBeans);
            if (message.scoreDelta != null && Object.hasOwnProperty.call(message, "scoreDelta"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.scoreDelta);
            if (message.newScore != null && Object.hasOwnProperty.call(message, "newScore"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.newScore);
            return writer;
        };

        /**
         * Encodes the specified GomokuSettleDetail message, length delimited. Does not implicitly {@link proto.GomokuSettleDetail.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuSettleDetail
         * @static
         * @param {proto.IGomokuSettleDetail} message GomokuSettleDetail message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuSettleDetail.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuSettleDetail message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuSettleDetail
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuSettleDetail} GomokuSettleDetail
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuSettleDetail.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuSettleDetail();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.playerId = reader.int64();
                        break;
                    }
                case 2: {
                        message.nickname = reader.string();
                        break;
                    }
                case 3: {
                        message.color = reader.int32();
                        break;
                    }
                case 4: {
                        message.beansDelta = reader.int64();
                        break;
                    }
                case 5: {
                        message.newBeans = reader.int64();
                        break;
                    }
                case 6: {
                        message.scoreDelta = reader.int32();
                        break;
                    }
                case 7: {
                        message.newScore = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuSettleDetail message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuSettleDetail
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuSettleDetail} GomokuSettleDetail
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuSettleDetail.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuSettleDetail message.
         * @function verify
         * @memberof proto.GomokuSettleDetail
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuSettleDetail.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (!$util.isInteger(message.playerId) && !(message.playerId && $util.isInteger(message.playerId.low) && $util.isInteger(message.playerId.high)))
                    return "playerId: integer|Long expected";
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                if (!$util.isString(message.nickname))
                    return "nickname: string expected";
            if (message.color != null && Object.hasOwnProperty.call(message, "color"))
                switch (message.color) {
                default:
                    return "color: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.beansDelta != null && Object.hasOwnProperty.call(message, "beansDelta"))
                if (!$util.isInteger(message.beansDelta) && !(message.beansDelta && $util.isInteger(message.beansDelta.low) && $util.isInteger(message.beansDelta.high)))
                    return "beansDelta: integer|Long expected";
            if (message.newBeans != null && Object.hasOwnProperty.call(message, "newBeans"))
                if (!$util.isInteger(message.newBeans) && !(message.newBeans && $util.isInteger(message.newBeans.low) && $util.isInteger(message.newBeans.high)))
                    return "newBeans: integer|Long expected";
            if (message.scoreDelta != null && Object.hasOwnProperty.call(message, "scoreDelta"))
                if (!$util.isInteger(message.scoreDelta))
                    return "scoreDelta: integer expected";
            if (message.newScore != null && Object.hasOwnProperty.call(message, "newScore"))
                if (!$util.isInteger(message.newScore))
                    return "newScore: integer expected";
            return null;
        };

        /**
         * Creates a GomokuSettleDetail message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuSettleDetail
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuSettleDetail} GomokuSettleDetail
         */
        GomokuSettleDetail.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuSettleDetail)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuSettleDetail: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuSettleDetail();
            if (object.playerId != null)
                if ($util.Long)
                    message.playerId = $util.Long.fromValue(object.playerId, false);
                else if (typeof object.playerId === "string")
                    message.playerId = parseInt(object.playerId, 10);
                else if (typeof object.playerId === "number")
                    message.playerId = object.playerId;
                else if (typeof object.playerId === "object")
                    message.playerId = new $util.LongBits(object.playerId.low >>> 0, object.playerId.high >>> 0).toNumber();
            if (object.nickname != null)
                message.nickname = String(object.nickname);
            switch (object.color) {
            default:
                if (typeof object.color === "number") {
                    message.color = object.color;
                    break;
                }
                break;
            case "GomokuPieceNone":
            case 0:
                message.color = 0;
                break;
            case "GomokuPieceBlack":
            case 1:
                message.color = 1;
                break;
            case "GomokuPieceWhite":
            case 2:
                message.color = 2;
                break;
            }
            if (object.beansDelta != null)
                if ($util.Long)
                    message.beansDelta = $util.Long.fromValue(object.beansDelta, false);
                else if (typeof object.beansDelta === "string")
                    message.beansDelta = parseInt(object.beansDelta, 10);
                else if (typeof object.beansDelta === "number")
                    message.beansDelta = object.beansDelta;
                else if (typeof object.beansDelta === "object")
                    message.beansDelta = new $util.LongBits(object.beansDelta.low >>> 0, object.beansDelta.high >>> 0).toNumber();
            if (object.newBeans != null)
                if ($util.Long)
                    message.newBeans = $util.Long.fromValue(object.newBeans, false);
                else if (typeof object.newBeans === "string")
                    message.newBeans = parseInt(object.newBeans, 10);
                else if (typeof object.newBeans === "number")
                    message.newBeans = object.newBeans;
                else if (typeof object.newBeans === "object")
                    message.newBeans = new $util.LongBits(object.newBeans.low >>> 0, object.newBeans.high >>> 0).toNumber();
            if (object.scoreDelta != null)
                message.scoreDelta = object.scoreDelta | 0;
            if (object.newScore != null)
                message.newScore = object.newScore | 0;
            return message;
        };

        /**
         * Creates a plain object from a GomokuSettleDetail message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuSettleDetail
         * @static
         * @param {proto.GomokuSettleDetail} message GomokuSettleDetail
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuSettleDetail.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.playerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.playerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.nickname = "";
                object.color = options.enums === String ? "GomokuPieceNone" : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.beansDelta = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.beansDelta = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.newBeans = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.newBeans = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.scoreDelta = 0;
                object.newScore = 0;
            }
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.playerId = typeof message.playerId === "number" ? BigInt(message.playerId) : $util.Long.fromBits(message.playerId.low >>> 0, message.playerId.high >>> 0, false).toBigInt();
                else if (typeof message.playerId === "number")
                    object.playerId = options.longs === String ? String(message.playerId) : message.playerId;
                else
                    object.playerId = options.longs === String ? $util.Long.prototype.toString.call(message.playerId) : options.longs === Number ? new $util.LongBits(message.playerId.low >>> 0, message.playerId.high >>> 0).toNumber() : message.playerId;
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                object.nickname = message.nickname;
            if (message.color != null && Object.hasOwnProperty.call(message, "color"))
                object.color = options.enums === String ? $root.proto.GomokuPieceColor[message.color] === undefined ? message.color : $root.proto.GomokuPieceColor[message.color] : message.color;
            if (message.beansDelta != null && Object.hasOwnProperty.call(message, "beansDelta"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.beansDelta = typeof message.beansDelta === "number" ? BigInt(message.beansDelta) : $util.Long.fromBits(message.beansDelta.low >>> 0, message.beansDelta.high >>> 0, false).toBigInt();
                else if (typeof message.beansDelta === "number")
                    object.beansDelta = options.longs === String ? String(message.beansDelta) : message.beansDelta;
                else
                    object.beansDelta = options.longs === String ? $util.Long.prototype.toString.call(message.beansDelta) : options.longs === Number ? new $util.LongBits(message.beansDelta.low >>> 0, message.beansDelta.high >>> 0).toNumber() : message.beansDelta;
            if (message.newBeans != null && Object.hasOwnProperty.call(message, "newBeans"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.newBeans = typeof message.newBeans === "number" ? BigInt(message.newBeans) : $util.Long.fromBits(message.newBeans.low >>> 0, message.newBeans.high >>> 0, false).toBigInt();
                else if (typeof message.newBeans === "number")
                    object.newBeans = options.longs === String ? String(message.newBeans) : message.newBeans;
                else
                    object.newBeans = options.longs === String ? $util.Long.prototype.toString.call(message.newBeans) : options.longs === Number ? new $util.LongBits(message.newBeans.low >>> 0, message.newBeans.high >>> 0).toNumber() : message.newBeans;
            if (message.scoreDelta != null && Object.hasOwnProperty.call(message, "scoreDelta"))
                object.scoreDelta = message.scoreDelta;
            if (message.newScore != null && Object.hasOwnProperty.call(message, "newScore"))
                object.newScore = message.newScore;
            return object;
        };

        /**
         * Converts this GomokuSettleDetail to JSON.
         * @function toJSON
         * @memberof proto.GomokuSettleDetail
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuSettleDetail.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuSettleDetail
         * @function getTypeUrl
         * @memberof proto.GomokuSettleDetail
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuSettleDetail.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuSettleDetail";
        };

        return GomokuSettleDetail;
    })();

    proto.GomokuReplaySummary = (function() {

        /**
         * Properties of a GomokuReplaySummary.
         * @memberof proto
         * @interface IGomokuReplaySummary
         * @property {number|Long|null} [replayId] GomokuReplaySummary replayId
         * @property {number|Long|null} [endedAt] GomokuReplaySummary endedAt
         * @property {number|Long|null} [expiresAt] GomokuReplaySummary expiresAt
         * @property {Array.<proto.IGomokuReplaySeat>|null} [players] GomokuReplaySummary players
         * @property {proto.GomokuPieceColor|null} [winner] GomokuReplaySummary winner
         * @property {proto.GomokuGameOverReason|null} [reason] GomokuReplaySummary reason
         * @property {number|null} [moveCount] GomokuReplaySummary moveCount
         * @property {number|null} [boardSize] GomokuReplaySummary boardSize
         */

        /**
         * Constructs a new GomokuReplaySummary.
         * @memberof proto
         * @classdesc Represents a GomokuReplaySummary.
         * @implements IGomokuReplaySummary
         * @constructor
         * @param {proto.IGomokuReplaySummary=} [properties] Properties to set
         */
        function GomokuReplaySummary(properties) {
            this.players = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuReplaySummary replayId.
         * @member {number|Long} replayId
         * @memberof proto.GomokuReplaySummary
         * @instance
         */
        GomokuReplaySummary.prototype.replayId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuReplaySummary endedAt.
         * @member {number|Long} endedAt
         * @memberof proto.GomokuReplaySummary
         * @instance
         */
        GomokuReplaySummary.prototype.endedAt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuReplaySummary expiresAt.
         * @member {number|Long} expiresAt
         * @memberof proto.GomokuReplaySummary
         * @instance
         */
        GomokuReplaySummary.prototype.expiresAt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuReplaySummary players.
         * @member {Array.<proto.IGomokuReplaySeat>} players
         * @memberof proto.GomokuReplaySummary
         * @instance
         */
        GomokuReplaySummary.prototype.players = $util.emptyArray;

        /**
         * GomokuReplaySummary winner.
         * @member {proto.GomokuPieceColor} winner
         * @memberof proto.GomokuReplaySummary
         * @instance
         */
        GomokuReplaySummary.prototype.winner = 0;

        /**
         * GomokuReplaySummary reason.
         * @member {proto.GomokuGameOverReason} reason
         * @memberof proto.GomokuReplaySummary
         * @instance
         */
        GomokuReplaySummary.prototype.reason = 0;

        /**
         * GomokuReplaySummary moveCount.
         * @member {number} moveCount
         * @memberof proto.GomokuReplaySummary
         * @instance
         */
        GomokuReplaySummary.prototype.moveCount = 0;

        /**
         * GomokuReplaySummary boardSize.
         * @member {number} boardSize
         * @memberof proto.GomokuReplaySummary
         * @instance
         */
        GomokuReplaySummary.prototype.boardSize = 0;

        /**
         * Creates a new GomokuReplaySummary instance using the specified properties.
         * @function create
         * @memberof proto.GomokuReplaySummary
         * @static
         * @param {proto.IGomokuReplaySummary=} [properties] Properties to set
         * @returns {proto.GomokuReplaySummary} GomokuReplaySummary instance
         */
        GomokuReplaySummary.create = function create(properties) {
            return new GomokuReplaySummary(properties);
        };

        /**
         * Encodes the specified GomokuReplaySummary message. Does not implicitly {@link proto.GomokuReplaySummary.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuReplaySummary
         * @static
         * @param {proto.IGomokuReplaySummary} message GomokuReplaySummary message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuReplaySummary.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.replayId != null && Object.hasOwnProperty.call(message, "replayId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.replayId);
            if (message.endedAt != null && Object.hasOwnProperty.call(message, "endedAt"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.endedAt);
            if (message.expiresAt != null && Object.hasOwnProperty.call(message, "expiresAt"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.expiresAt);
            if (message.players != null && message.players.length)
                for (let i = 0; i < message.players.length; ++i)
                    $root.proto.GomokuReplaySeat.encode(message.players[i], writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
            if (message.winner != null && Object.hasOwnProperty.call(message, "winner"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.winner);
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.reason);
            if (message.moveCount != null && Object.hasOwnProperty.call(message, "moveCount"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.moveCount);
            if (message.boardSize != null && Object.hasOwnProperty.call(message, "boardSize"))
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.boardSize);
            return writer;
        };

        /**
         * Encodes the specified GomokuReplaySummary message, length delimited. Does not implicitly {@link proto.GomokuReplaySummary.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuReplaySummary
         * @static
         * @param {proto.IGomokuReplaySummary} message GomokuReplaySummary message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuReplaySummary.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuReplaySummary message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuReplaySummary
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuReplaySummary} GomokuReplaySummary
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuReplaySummary.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuReplaySummary();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.replayId = reader.int64();
                        break;
                    }
                case 2: {
                        message.endedAt = reader.int64();
                        break;
                    }
                case 3: {
                        message.expiresAt = reader.int64();
                        break;
                    }
                case 4: {
                        if (!(message.players && message.players.length))
                            message.players = [];
                        message.players.push($root.proto.GomokuReplaySeat.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 5: {
                        message.winner = reader.int32();
                        break;
                    }
                case 6: {
                        message.reason = reader.int32();
                        break;
                    }
                case 7: {
                        message.moveCount = reader.int32();
                        break;
                    }
                case 8: {
                        message.boardSize = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuReplaySummary message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuReplaySummary
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuReplaySummary} GomokuReplaySummary
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuReplaySummary.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuReplaySummary message.
         * @function verify
         * @memberof proto.GomokuReplaySummary
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuReplaySummary.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.replayId != null && Object.hasOwnProperty.call(message, "replayId"))
                if (!$util.isInteger(message.replayId) && !(message.replayId && $util.isInteger(message.replayId.low) && $util.isInteger(message.replayId.high)))
                    return "replayId: integer|Long expected";
            if (message.endedAt != null && Object.hasOwnProperty.call(message, "endedAt"))
                if (!$util.isInteger(message.endedAt) && !(message.endedAt && $util.isInteger(message.endedAt.low) && $util.isInteger(message.endedAt.high)))
                    return "endedAt: integer|Long expected";
            if (message.expiresAt != null && Object.hasOwnProperty.call(message, "expiresAt"))
                if (!$util.isInteger(message.expiresAt) && !(message.expiresAt && $util.isInteger(message.expiresAt.low) && $util.isInteger(message.expiresAt.high)))
                    return "expiresAt: integer|Long expected";
            if (message.players != null && Object.hasOwnProperty.call(message, "players")) {
                if (!Array.isArray(message.players))
                    return "players: array expected";
                for (let i = 0; i < message.players.length; ++i) {
                    let error = $root.proto.GomokuReplaySeat.verify(message.players[i], long + 1);
                    if (error)
                        return "players." + error;
                }
            }
            if (message.winner != null && Object.hasOwnProperty.call(message, "winner"))
                switch (message.winner) {
                default:
                    return "winner: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                switch (message.reason) {
                default:
                    return "reason: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                    break;
                }
            if (message.moveCount != null && Object.hasOwnProperty.call(message, "moveCount"))
                if (!$util.isInteger(message.moveCount))
                    return "moveCount: integer expected";
            if (message.boardSize != null && Object.hasOwnProperty.call(message, "boardSize"))
                if (!$util.isInteger(message.boardSize))
                    return "boardSize: integer expected";
            return null;
        };

        /**
         * Creates a GomokuReplaySummary message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuReplaySummary
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuReplaySummary} GomokuReplaySummary
         */
        GomokuReplaySummary.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuReplaySummary)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuReplaySummary: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuReplaySummary();
            if (object.replayId != null)
                if ($util.Long)
                    message.replayId = $util.Long.fromValue(object.replayId, false);
                else if (typeof object.replayId === "string")
                    message.replayId = parseInt(object.replayId, 10);
                else if (typeof object.replayId === "number")
                    message.replayId = object.replayId;
                else if (typeof object.replayId === "object")
                    message.replayId = new $util.LongBits(object.replayId.low >>> 0, object.replayId.high >>> 0).toNumber();
            if (object.endedAt != null)
                if ($util.Long)
                    message.endedAt = $util.Long.fromValue(object.endedAt, false);
                else if (typeof object.endedAt === "string")
                    message.endedAt = parseInt(object.endedAt, 10);
                else if (typeof object.endedAt === "number")
                    message.endedAt = object.endedAt;
                else if (typeof object.endedAt === "object")
                    message.endedAt = new $util.LongBits(object.endedAt.low >>> 0, object.endedAt.high >>> 0).toNumber();
            if (object.expiresAt != null)
                if ($util.Long)
                    message.expiresAt = $util.Long.fromValue(object.expiresAt, false);
                else if (typeof object.expiresAt === "string")
                    message.expiresAt = parseInt(object.expiresAt, 10);
                else if (typeof object.expiresAt === "number")
                    message.expiresAt = object.expiresAt;
                else if (typeof object.expiresAt === "object")
                    message.expiresAt = new $util.LongBits(object.expiresAt.low >>> 0, object.expiresAt.high >>> 0).toNumber();
            if (object.players) {
                if (!Array.isArray(object.players))
                    throw TypeError(".proto.GomokuReplaySummary.players: array expected");
                message.players = [];
                for (let i = 0; i < object.players.length; ++i) {
                    if (!$util.isObject(object.players[i]))
                        throw TypeError(".proto.GomokuReplaySummary.players: object expected");
                    message.players[i] = $root.proto.GomokuReplaySeat.fromObject(object.players[i], long + 1);
                }
            }
            switch (object.winner) {
            default:
                if (typeof object.winner === "number") {
                    message.winner = object.winner;
                    break;
                }
                break;
            case "GomokuPieceNone":
            case 0:
                message.winner = 0;
                break;
            case "GomokuPieceBlack":
            case 1:
                message.winner = 1;
                break;
            case "GomokuPieceWhite":
            case 2:
                message.winner = 2;
                break;
            }
            switch (object.reason) {
            default:
                if (typeof object.reason === "number") {
                    message.reason = object.reason;
                    break;
                }
                break;
            case "GomokuGameOverNone":
            case 0:
                message.reason = 0;
                break;
            case "GomokuGameOverFiveInRow":
            case 1:
                message.reason = 1;
                break;
            case "GomokuGameOverResign":
            case 2:
                message.reason = 2;
                break;
            case "GomokuGameOverDrawAgree":
            case 3:
                message.reason = 3;
                break;
            case "GomokuGameOverBoardFull":
            case 4:
                message.reason = 4;
                break;
            }
            if (object.moveCount != null)
                message.moveCount = object.moveCount | 0;
            if (object.boardSize != null)
                message.boardSize = object.boardSize | 0;
            return message;
        };

        /**
         * Creates a plain object from a GomokuReplaySummary message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuReplaySummary
         * @static
         * @param {proto.GomokuReplaySummary} message GomokuReplaySummary
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuReplaySummary.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.players = [];
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.replayId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.replayId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.endedAt = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.endedAt = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.expiresAt = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.expiresAt = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.winner = options.enums === String ? "GomokuPieceNone" : 0;
                object.reason = options.enums === String ? "GomokuGameOverNone" : 0;
                object.moveCount = 0;
                object.boardSize = 0;
            }
            if (message.replayId != null && Object.hasOwnProperty.call(message, "replayId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.replayId = typeof message.replayId === "number" ? BigInt(message.replayId) : $util.Long.fromBits(message.replayId.low >>> 0, message.replayId.high >>> 0, false).toBigInt();
                else if (typeof message.replayId === "number")
                    object.replayId = options.longs === String ? String(message.replayId) : message.replayId;
                else
                    object.replayId = options.longs === String ? $util.Long.prototype.toString.call(message.replayId) : options.longs === Number ? new $util.LongBits(message.replayId.low >>> 0, message.replayId.high >>> 0).toNumber() : message.replayId;
            if (message.endedAt != null && Object.hasOwnProperty.call(message, "endedAt"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.endedAt = typeof message.endedAt === "number" ? BigInt(message.endedAt) : $util.Long.fromBits(message.endedAt.low >>> 0, message.endedAt.high >>> 0, false).toBigInt();
                else if (typeof message.endedAt === "number")
                    object.endedAt = options.longs === String ? String(message.endedAt) : message.endedAt;
                else
                    object.endedAt = options.longs === String ? $util.Long.prototype.toString.call(message.endedAt) : options.longs === Number ? new $util.LongBits(message.endedAt.low >>> 0, message.endedAt.high >>> 0).toNumber() : message.endedAt;
            if (message.expiresAt != null && Object.hasOwnProperty.call(message, "expiresAt"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.expiresAt = typeof message.expiresAt === "number" ? BigInt(message.expiresAt) : $util.Long.fromBits(message.expiresAt.low >>> 0, message.expiresAt.high >>> 0, false).toBigInt();
                else if (typeof message.expiresAt === "number")
                    object.expiresAt = options.longs === String ? String(message.expiresAt) : message.expiresAt;
                else
                    object.expiresAt = options.longs === String ? $util.Long.prototype.toString.call(message.expiresAt) : options.longs === Number ? new $util.LongBits(message.expiresAt.low >>> 0, message.expiresAt.high >>> 0).toNumber() : message.expiresAt;
            if (message.players && message.players.length) {
                object.players = [];
                for (let j = 0; j < message.players.length; ++j)
                    object.players[j] = $root.proto.GomokuReplaySeat.toObject(message.players[j], options, q + 1);
            }
            if (message.winner != null && Object.hasOwnProperty.call(message, "winner"))
                object.winner = options.enums === String ? $root.proto.GomokuPieceColor[message.winner] === undefined ? message.winner : $root.proto.GomokuPieceColor[message.winner] : message.winner;
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                object.reason = options.enums === String ? $root.proto.GomokuGameOverReason[message.reason] === undefined ? message.reason : $root.proto.GomokuGameOverReason[message.reason] : message.reason;
            if (message.moveCount != null && Object.hasOwnProperty.call(message, "moveCount"))
                object.moveCount = message.moveCount;
            if (message.boardSize != null && Object.hasOwnProperty.call(message, "boardSize"))
                object.boardSize = message.boardSize;
            return object;
        };

        /**
         * Converts this GomokuReplaySummary to JSON.
         * @function toJSON
         * @memberof proto.GomokuReplaySummary
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuReplaySummary.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuReplaySummary
         * @function getTypeUrl
         * @memberof proto.GomokuReplaySummary
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuReplaySummary.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuReplaySummary";
        };

        return GomokuReplaySummary;
    })();

    proto.GomokuReplaySeat = (function() {

        /**
         * Properties of a GomokuReplaySeat.
         * @memberof proto
         * @interface IGomokuReplaySeat
         * @property {number|Long|null} [playerId] GomokuReplaySeat playerId
         * @property {string|null} [nickname] GomokuReplaySeat nickname
         * @property {proto.GomokuPieceColor|null} [color] GomokuReplaySeat color
         */

        /**
         * Constructs a new GomokuReplaySeat.
         * @memberof proto
         * @classdesc Represents a GomokuReplaySeat.
         * @implements IGomokuReplaySeat
         * @constructor
         * @param {proto.IGomokuReplaySeat=} [properties] Properties to set
         */
        function GomokuReplaySeat(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuReplaySeat playerId.
         * @member {number|Long} playerId
         * @memberof proto.GomokuReplaySeat
         * @instance
         */
        GomokuReplaySeat.prototype.playerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GomokuReplaySeat nickname.
         * @member {string} nickname
         * @memberof proto.GomokuReplaySeat
         * @instance
         */
        GomokuReplaySeat.prototype.nickname = "";

        /**
         * GomokuReplaySeat color.
         * @member {proto.GomokuPieceColor} color
         * @memberof proto.GomokuReplaySeat
         * @instance
         */
        GomokuReplaySeat.prototype.color = 0;

        /**
         * Creates a new GomokuReplaySeat instance using the specified properties.
         * @function create
         * @memberof proto.GomokuReplaySeat
         * @static
         * @param {proto.IGomokuReplaySeat=} [properties] Properties to set
         * @returns {proto.GomokuReplaySeat} GomokuReplaySeat instance
         */
        GomokuReplaySeat.create = function create(properties) {
            return new GomokuReplaySeat(properties);
        };

        /**
         * Encodes the specified GomokuReplaySeat message. Does not implicitly {@link proto.GomokuReplaySeat.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuReplaySeat
         * @static
         * @param {proto.IGomokuReplaySeat} message GomokuReplaySeat message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuReplaySeat.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.playerId);
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.nickname);
            if (message.color != null && Object.hasOwnProperty.call(message, "color"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.color);
            return writer;
        };

        /**
         * Encodes the specified GomokuReplaySeat message, length delimited. Does not implicitly {@link proto.GomokuReplaySeat.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuReplaySeat
         * @static
         * @param {proto.IGomokuReplaySeat} message GomokuReplaySeat message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuReplaySeat.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuReplaySeat message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuReplaySeat
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuReplaySeat} GomokuReplaySeat
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuReplaySeat.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuReplaySeat();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.playerId = reader.int64();
                        break;
                    }
                case 2: {
                        message.nickname = reader.string();
                        break;
                    }
                case 3: {
                        message.color = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuReplaySeat message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuReplaySeat
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuReplaySeat} GomokuReplaySeat
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuReplaySeat.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuReplaySeat message.
         * @function verify
         * @memberof proto.GomokuReplaySeat
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuReplaySeat.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (!$util.isInteger(message.playerId) && !(message.playerId && $util.isInteger(message.playerId.low) && $util.isInteger(message.playerId.high)))
                    return "playerId: integer|Long expected";
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                if (!$util.isString(message.nickname))
                    return "nickname: string expected";
            if (message.color != null && Object.hasOwnProperty.call(message, "color"))
                switch (message.color) {
                default:
                    return "color: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            return null;
        };

        /**
         * Creates a GomokuReplaySeat message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuReplaySeat
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuReplaySeat} GomokuReplaySeat
         */
        GomokuReplaySeat.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuReplaySeat)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuReplaySeat: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuReplaySeat();
            if (object.playerId != null)
                if ($util.Long)
                    message.playerId = $util.Long.fromValue(object.playerId, false);
                else if (typeof object.playerId === "string")
                    message.playerId = parseInt(object.playerId, 10);
                else if (typeof object.playerId === "number")
                    message.playerId = object.playerId;
                else if (typeof object.playerId === "object")
                    message.playerId = new $util.LongBits(object.playerId.low >>> 0, object.playerId.high >>> 0).toNumber();
            if (object.nickname != null)
                message.nickname = String(object.nickname);
            switch (object.color) {
            default:
                if (typeof object.color === "number") {
                    message.color = object.color;
                    break;
                }
                break;
            case "GomokuPieceNone":
            case 0:
                message.color = 0;
                break;
            case "GomokuPieceBlack":
            case 1:
                message.color = 1;
                break;
            case "GomokuPieceWhite":
            case 2:
                message.color = 2;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a GomokuReplaySeat message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuReplaySeat
         * @static
         * @param {proto.GomokuReplaySeat} message GomokuReplaySeat
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuReplaySeat.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.playerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.playerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.nickname = "";
                object.color = options.enums === String ? "GomokuPieceNone" : 0;
            }
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.playerId = typeof message.playerId === "number" ? BigInt(message.playerId) : $util.Long.fromBits(message.playerId.low >>> 0, message.playerId.high >>> 0, false).toBigInt();
                else if (typeof message.playerId === "number")
                    object.playerId = options.longs === String ? String(message.playerId) : message.playerId;
                else
                    object.playerId = options.longs === String ? $util.Long.prototype.toString.call(message.playerId) : options.longs === Number ? new $util.LongBits(message.playerId.low >>> 0, message.playerId.high >>> 0).toNumber() : message.playerId;
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                object.nickname = message.nickname;
            if (message.color != null && Object.hasOwnProperty.call(message, "color"))
                object.color = options.enums === String ? $root.proto.GomokuPieceColor[message.color] === undefined ? message.color : $root.proto.GomokuPieceColor[message.color] : message.color;
            return object;
        };

        /**
         * Converts this GomokuReplaySeat to JSON.
         * @function toJSON
         * @memberof proto.GomokuReplaySeat
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuReplaySeat.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuReplaySeat
         * @function getTypeUrl
         * @memberof proto.GomokuReplaySeat
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuReplaySeat.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuReplaySeat";
        };

        return GomokuReplaySeat;
    })();

    proto.GomokuReplayAction = (function() {

        /**
         * Properties of a GomokuReplayAction.
         * @memberof proto
         * @interface IGomokuReplayAction
         * @property {proto.GomokuReplayActionKind|null} [kind] GomokuReplayAction kind
         * @property {proto.GomokuPieceColor|null} [color] GomokuReplayAction color
         * @property {number|null} [x] GomokuReplayAction x
         * @property {number|null} [y] GomokuReplayAction y
         */

        /**
         * Constructs a new GomokuReplayAction.
         * @memberof proto
         * @classdesc Represents a GomokuReplayAction.
         * @implements IGomokuReplayAction
         * @constructor
         * @param {proto.IGomokuReplayAction=} [properties] Properties to set
         */
        function GomokuReplayAction(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GomokuReplayAction kind.
         * @member {proto.GomokuReplayActionKind} kind
         * @memberof proto.GomokuReplayAction
         * @instance
         */
        GomokuReplayAction.prototype.kind = 0;

        /**
         * GomokuReplayAction color.
         * @member {proto.GomokuPieceColor} color
         * @memberof proto.GomokuReplayAction
         * @instance
         */
        GomokuReplayAction.prototype.color = 0;

        /**
         * GomokuReplayAction x.
         * @member {number} x
         * @memberof proto.GomokuReplayAction
         * @instance
         */
        GomokuReplayAction.prototype.x = 0;

        /**
         * GomokuReplayAction y.
         * @member {number} y
         * @memberof proto.GomokuReplayAction
         * @instance
         */
        GomokuReplayAction.prototype.y = 0;

        /**
         * Creates a new GomokuReplayAction instance using the specified properties.
         * @function create
         * @memberof proto.GomokuReplayAction
         * @static
         * @param {proto.IGomokuReplayAction=} [properties] Properties to set
         * @returns {proto.GomokuReplayAction} GomokuReplayAction instance
         */
        GomokuReplayAction.create = function create(properties) {
            return new GomokuReplayAction(properties);
        };

        /**
         * Encodes the specified GomokuReplayAction message. Does not implicitly {@link proto.GomokuReplayAction.verify|verify} messages.
         * @function encode
         * @memberof proto.GomokuReplayAction
         * @static
         * @param {proto.IGomokuReplayAction} message GomokuReplayAction message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuReplayAction.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.kind != null && Object.hasOwnProperty.call(message, "kind"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.kind);
            if (message.color != null && Object.hasOwnProperty.call(message, "color"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.color);
            if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.x);
            if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.y);
            return writer;
        };

        /**
         * Encodes the specified GomokuReplayAction message, length delimited. Does not implicitly {@link proto.GomokuReplayAction.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GomokuReplayAction
         * @static
         * @param {proto.IGomokuReplayAction} message GomokuReplayAction message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GomokuReplayAction.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GomokuReplayAction message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GomokuReplayAction
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GomokuReplayAction} GomokuReplayAction
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuReplayAction.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GomokuReplayAction();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.kind = reader.int32();
                        break;
                    }
                case 2: {
                        message.color = reader.int32();
                        break;
                    }
                case 3: {
                        message.x = reader.int32();
                        break;
                    }
                case 4: {
                        message.y = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GomokuReplayAction message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GomokuReplayAction
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GomokuReplayAction} GomokuReplayAction
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GomokuReplayAction.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GomokuReplayAction message.
         * @function verify
         * @memberof proto.GomokuReplayAction
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GomokuReplayAction.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.kind != null && Object.hasOwnProperty.call(message, "kind"))
                switch (message.kind) {
                default:
                    return "kind: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                    break;
                }
            if (message.color != null && Object.hasOwnProperty.call(message, "color"))
                switch (message.color) {
                default:
                    return "color: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                if (!$util.isInteger(message.x))
                    return "x: integer expected";
            if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                if (!$util.isInteger(message.y))
                    return "y: integer expected";
            return null;
        };

        /**
         * Creates a GomokuReplayAction message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GomokuReplayAction
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GomokuReplayAction} GomokuReplayAction
         */
        GomokuReplayAction.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GomokuReplayAction)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GomokuReplayAction: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GomokuReplayAction();
            switch (object.kind) {
            default:
                if (typeof object.kind === "number") {
                    message.kind = object.kind;
                    break;
                }
                break;
            case "GomokuReplayUnknown":
            case 0:
                message.kind = 0;
                break;
            case "GomokuReplayMove":
            case 1:
                message.kind = 1;
                break;
            case "GomokuReplayResign":
            case 2:
                message.kind = 2;
                break;
            case "GomokuReplayOfferDraw":
            case 3:
                message.kind = 3;
                break;
            case "GomokuReplayRejectDraw":
            case 4:
                message.kind = 4;
                break;
            case "GomokuReplayAcceptDraw":
            case 5:
                message.kind = 5;
                break;
            }
            switch (object.color) {
            default:
                if (typeof object.color === "number") {
                    message.color = object.color;
                    break;
                }
                break;
            case "GomokuPieceNone":
            case 0:
                message.color = 0;
                break;
            case "GomokuPieceBlack":
            case 1:
                message.color = 1;
                break;
            case "GomokuPieceWhite":
            case 2:
                message.color = 2;
                break;
            }
            if (object.x != null)
                message.x = object.x | 0;
            if (object.y != null)
                message.y = object.y | 0;
            return message;
        };

        /**
         * Creates a plain object from a GomokuReplayAction message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GomokuReplayAction
         * @static
         * @param {proto.GomokuReplayAction} message GomokuReplayAction
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GomokuReplayAction.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.kind = options.enums === String ? "GomokuReplayUnknown" : 0;
                object.color = options.enums === String ? "GomokuPieceNone" : 0;
                object.x = 0;
                object.y = 0;
            }
            if (message.kind != null && Object.hasOwnProperty.call(message, "kind"))
                object.kind = options.enums === String ? $root.proto.GomokuReplayActionKind[message.kind] === undefined ? message.kind : $root.proto.GomokuReplayActionKind[message.kind] : message.kind;
            if (message.color != null && Object.hasOwnProperty.call(message, "color"))
                object.color = options.enums === String ? $root.proto.GomokuPieceColor[message.color] === undefined ? message.color : $root.proto.GomokuPieceColor[message.color] : message.color;
            if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                object.x = message.x;
            if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                object.y = message.y;
            return object;
        };

        /**
         * Converts this GomokuReplayAction to JSON.
         * @function toJSON
         * @memberof proto.GomokuReplayAction
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GomokuReplayAction.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GomokuReplayAction
         * @function getTypeUrl
         * @memberof proto.GomokuReplayAction
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GomokuReplayAction.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GomokuReplayAction";
        };

        return GomokuReplayAction;
    })();

    /**
     * GomokuReplayActionKind enum.
     * @name proto.GomokuReplayActionKind
     * @enum {number}
     * @property {number} GomokuReplayUnknown=0 GomokuReplayUnknown value
     * @property {number} GomokuReplayMove=1 GomokuReplayMove value
     * @property {number} GomokuReplayResign=2 GomokuReplayResign value
     * @property {number} GomokuReplayOfferDraw=3 GomokuReplayOfferDraw value
     * @property {number} GomokuReplayRejectDraw=4 GomokuReplayRejectDraw value
     * @property {number} GomokuReplayAcceptDraw=5 GomokuReplayAcceptDraw value
     */
    proto.GomokuReplayActionKind = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "GomokuReplayUnknown"] = 0;
        values[valuesById[1] = "GomokuReplayMove"] = 1;
        values[valuesById[2] = "GomokuReplayResign"] = 2;
        values[valuesById[3] = "GomokuReplayOfferDraw"] = 3;
        values[valuesById[4] = "GomokuReplayRejectDraw"] = 4;
        values[valuesById[5] = "GomokuReplayAcceptDraw"] = 5;
        return values;
    })();

    proto.HeartBeatReq = (function() {

        /**
         * Properties of a HeartBeatReq.
         * @memberof proto
         * @interface IHeartBeatReq
         * @property {number|Long|null} [clientTime] HeartBeatReq clientTime
         */

        /**
         * Constructs a new HeartBeatReq.
         * @memberof proto
         * @classdesc Represents a HeartBeatReq.
         * @implements IHeartBeatReq
         * @constructor
         * @param {proto.IHeartBeatReq=} [properties] Properties to set
         */
        function HeartBeatReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HeartBeatReq clientTime.
         * @member {number|Long} clientTime
         * @memberof proto.HeartBeatReq
         * @instance
         */
        HeartBeatReq.prototype.clientTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new HeartBeatReq instance using the specified properties.
         * @function create
         * @memberof proto.HeartBeatReq
         * @static
         * @param {proto.IHeartBeatReq=} [properties] Properties to set
         * @returns {proto.HeartBeatReq} HeartBeatReq instance
         */
        HeartBeatReq.create = function create(properties) {
            return new HeartBeatReq(properties);
        };

        /**
         * Encodes the specified HeartBeatReq message. Does not implicitly {@link proto.HeartBeatReq.verify|verify} messages.
         * @function encode
         * @memberof proto.HeartBeatReq
         * @static
         * @param {proto.IHeartBeatReq} message HeartBeatReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HeartBeatReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.clientTime != null && Object.hasOwnProperty.call(message, "clientTime"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.clientTime);
            return writer;
        };

        /**
         * Encodes the specified HeartBeatReq message, length delimited. Does not implicitly {@link proto.HeartBeatReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.HeartBeatReq
         * @static
         * @param {proto.IHeartBeatReq} message HeartBeatReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HeartBeatReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a HeartBeatReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.HeartBeatReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.HeartBeatReq} HeartBeatReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HeartBeatReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.HeartBeatReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.clientTime = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a HeartBeatReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.HeartBeatReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.HeartBeatReq} HeartBeatReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HeartBeatReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HeartBeatReq message.
         * @function verify
         * @memberof proto.HeartBeatReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HeartBeatReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.clientTime != null && Object.hasOwnProperty.call(message, "clientTime"))
                if (!$util.isInteger(message.clientTime) && !(message.clientTime && $util.isInteger(message.clientTime.low) && $util.isInteger(message.clientTime.high)))
                    return "clientTime: integer|Long expected";
            return null;
        };

        /**
         * Creates a HeartBeatReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.HeartBeatReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.HeartBeatReq} HeartBeatReq
         */
        HeartBeatReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.HeartBeatReq)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.HeartBeatReq: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.HeartBeatReq();
            if (object.clientTime != null)
                if ($util.Long)
                    message.clientTime = $util.Long.fromValue(object.clientTime, false);
                else if (typeof object.clientTime === "string")
                    message.clientTime = parseInt(object.clientTime, 10);
                else if (typeof object.clientTime === "number")
                    message.clientTime = object.clientTime;
                else if (typeof object.clientTime === "object")
                    message.clientTime = new $util.LongBits(object.clientTime.low >>> 0, object.clientTime.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a HeartBeatReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.HeartBeatReq
         * @static
         * @param {proto.HeartBeatReq} message HeartBeatReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        HeartBeatReq.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.clientTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.clientTime = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            if (message.clientTime != null && Object.hasOwnProperty.call(message, "clientTime"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.clientTime = typeof message.clientTime === "number" ? BigInt(message.clientTime) : $util.Long.fromBits(message.clientTime.low >>> 0, message.clientTime.high >>> 0, false).toBigInt();
                else if (typeof message.clientTime === "number")
                    object.clientTime = options.longs === String ? String(message.clientTime) : message.clientTime;
                else
                    object.clientTime = options.longs === String ? $util.Long.prototype.toString.call(message.clientTime) : options.longs === Number ? new $util.LongBits(message.clientTime.low >>> 0, message.clientTime.high >>> 0).toNumber() : message.clientTime;
            return object;
        };

        /**
         * Converts this HeartBeatReq to JSON.
         * @function toJSON
         * @memberof proto.HeartBeatReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        HeartBeatReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for HeartBeatReq
         * @function getTypeUrl
         * @memberof proto.HeartBeatReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        HeartBeatReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.HeartBeatReq";
        };

        return HeartBeatReq;
    })();

    proto.HeartBeatResp = (function() {

        /**
         * Properties of a HeartBeatResp.
         * @memberof proto
         * @interface IHeartBeatResp
         * @property {number|Long|null} [serverTime] HeartBeatResp serverTime
         */

        /**
         * Constructs a new HeartBeatResp.
         * @memberof proto
         * @classdesc Represents a HeartBeatResp.
         * @implements IHeartBeatResp
         * @constructor
         * @param {proto.IHeartBeatResp=} [properties] Properties to set
         */
        function HeartBeatResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HeartBeatResp serverTime.
         * @member {number|Long} serverTime
         * @memberof proto.HeartBeatResp
         * @instance
         */
        HeartBeatResp.prototype.serverTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new HeartBeatResp instance using the specified properties.
         * @function create
         * @memberof proto.HeartBeatResp
         * @static
         * @param {proto.IHeartBeatResp=} [properties] Properties to set
         * @returns {proto.HeartBeatResp} HeartBeatResp instance
         */
        HeartBeatResp.create = function create(properties) {
            return new HeartBeatResp(properties);
        };

        /**
         * Encodes the specified HeartBeatResp message. Does not implicitly {@link proto.HeartBeatResp.verify|verify} messages.
         * @function encode
         * @memberof proto.HeartBeatResp
         * @static
         * @param {proto.IHeartBeatResp} message HeartBeatResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HeartBeatResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.serverTime);
            return writer;
        };

        /**
         * Encodes the specified HeartBeatResp message, length delimited. Does not implicitly {@link proto.HeartBeatResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.HeartBeatResp
         * @static
         * @param {proto.IHeartBeatResp} message HeartBeatResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HeartBeatResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a HeartBeatResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.HeartBeatResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.HeartBeatResp} HeartBeatResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HeartBeatResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.HeartBeatResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.serverTime = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a HeartBeatResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.HeartBeatResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.HeartBeatResp} HeartBeatResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HeartBeatResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HeartBeatResp message.
         * @function verify
         * @memberof proto.HeartBeatResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HeartBeatResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                if (!$util.isInteger(message.serverTime) && !(message.serverTime && $util.isInteger(message.serverTime.low) && $util.isInteger(message.serverTime.high)))
                    return "serverTime: integer|Long expected";
            return null;
        };

        /**
         * Creates a HeartBeatResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.HeartBeatResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.HeartBeatResp} HeartBeatResp
         */
        HeartBeatResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.HeartBeatResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.HeartBeatResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.HeartBeatResp();
            if (object.serverTime != null)
                if ($util.Long)
                    message.serverTime = $util.Long.fromValue(object.serverTime, false);
                else if (typeof object.serverTime === "string")
                    message.serverTime = parseInt(object.serverTime, 10);
                else if (typeof object.serverTime === "number")
                    message.serverTime = object.serverTime;
                else if (typeof object.serverTime === "object")
                    message.serverTime = new $util.LongBits(object.serverTime.low >>> 0, object.serverTime.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a HeartBeatResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.HeartBeatResp
         * @static
         * @param {proto.HeartBeatResp} message HeartBeatResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        HeartBeatResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.serverTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.serverTime = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.serverTime = typeof message.serverTime === "number" ? BigInt(message.serverTime) : $util.Long.fromBits(message.serverTime.low >>> 0, message.serverTime.high >>> 0, false).toBigInt();
                else if (typeof message.serverTime === "number")
                    object.serverTime = options.longs === String ? String(message.serverTime) : message.serverTime;
                else
                    object.serverTime = options.longs === String ? $util.Long.prototype.toString.call(message.serverTime) : options.longs === Number ? new $util.LongBits(message.serverTime.low >>> 0, message.serverTime.high >>> 0).toNumber() : message.serverTime;
            return object;
        };

        /**
         * Converts this HeartBeatResp to JSON.
         * @function toJSON
         * @memberof proto.HeartBeatResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        HeartBeatResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for HeartBeatResp
         * @function getTypeUrl
         * @memberof proto.HeartBeatResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        HeartBeatResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.HeartBeatResp";
        };

        return HeartBeatResp;
    })();

    proto.AccountLoginReq = (function() {

        /**
         * Properties of an AccountLoginReq.
         * @memberof proto
         * @interface IAccountLoginReq
         * @property {proto.LoginType|null} [loginType] AccountLoginReq loginType
         * @property {string|null} [loginName] AccountLoginReq loginName
         * @property {string|null} [token] AccountLoginReq token
         */

        /**
         * Constructs a new AccountLoginReq.
         * @memberof proto
         * @classdesc Represents an AccountLoginReq.
         * @implements IAccountLoginReq
         * @constructor
         * @param {proto.IAccountLoginReq=} [properties] Properties to set
         */
        function AccountLoginReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * AccountLoginReq loginType.
         * @member {proto.LoginType} loginType
         * @memberof proto.AccountLoginReq
         * @instance
         */
        AccountLoginReq.prototype.loginType = 0;

        /**
         * AccountLoginReq loginName.
         * @member {string} loginName
         * @memberof proto.AccountLoginReq
         * @instance
         */
        AccountLoginReq.prototype.loginName = "";

        /**
         * AccountLoginReq token.
         * @member {string} token
         * @memberof proto.AccountLoginReq
         * @instance
         */
        AccountLoginReq.prototype.token = "";

        /**
         * Creates a new AccountLoginReq instance using the specified properties.
         * @function create
         * @memberof proto.AccountLoginReq
         * @static
         * @param {proto.IAccountLoginReq=} [properties] Properties to set
         * @returns {proto.AccountLoginReq} AccountLoginReq instance
         */
        AccountLoginReq.create = function create(properties) {
            return new AccountLoginReq(properties);
        };

        /**
         * Encodes the specified AccountLoginReq message. Does not implicitly {@link proto.AccountLoginReq.verify|verify} messages.
         * @function encode
         * @memberof proto.AccountLoginReq
         * @static
         * @param {proto.IAccountLoginReq} message AccountLoginReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AccountLoginReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.loginType != null && Object.hasOwnProperty.call(message, "loginType"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.loginType);
            if (message.loginName != null && Object.hasOwnProperty.call(message, "loginName"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.loginName);
            if (message.token != null && Object.hasOwnProperty.call(message, "token"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.token);
            return writer;
        };

        /**
         * Encodes the specified AccountLoginReq message, length delimited. Does not implicitly {@link proto.AccountLoginReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.AccountLoginReq
         * @static
         * @param {proto.IAccountLoginReq} message AccountLoginReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AccountLoginReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes an AccountLoginReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.AccountLoginReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.AccountLoginReq} AccountLoginReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AccountLoginReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.AccountLoginReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.loginType = reader.int32();
                        break;
                    }
                case 2: {
                        message.loginName = reader.string();
                        break;
                    }
                case 3: {
                        message.token = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes an AccountLoginReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.AccountLoginReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.AccountLoginReq} AccountLoginReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AccountLoginReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an AccountLoginReq message.
         * @function verify
         * @memberof proto.AccountLoginReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        AccountLoginReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.loginType != null && Object.hasOwnProperty.call(message, "loginType"))
                switch (message.loginType) {
                default:
                    return "loginType: enum value expected";
                case 0:
                case 1:
                    break;
                }
            if (message.loginName != null && Object.hasOwnProperty.call(message, "loginName"))
                if (!$util.isString(message.loginName))
                    return "loginName: string expected";
            if (message.token != null && Object.hasOwnProperty.call(message, "token"))
                if (!$util.isString(message.token))
                    return "token: string expected";
            return null;
        };

        /**
         * Creates an AccountLoginReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.AccountLoginReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.AccountLoginReq} AccountLoginReq
         */
        AccountLoginReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.AccountLoginReq)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.AccountLoginReq: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.AccountLoginReq();
            switch (object.loginType) {
            default:
                if (typeof object.loginType === "number") {
                    message.loginType = object.loginType;
                    break;
                }
                break;
            case "LoginUnknown":
            case 0:
                message.loginType = 0;
                break;
            case "LoginDebug":
            case 1:
                message.loginType = 1;
                break;
            }
            if (object.loginName != null)
                message.loginName = String(object.loginName);
            if (object.token != null)
                message.token = String(object.token);
            return message;
        };

        /**
         * Creates a plain object from an AccountLoginReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.AccountLoginReq
         * @static
         * @param {proto.AccountLoginReq} message AccountLoginReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        AccountLoginReq.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.loginType = options.enums === String ? "LoginUnknown" : 0;
                object.loginName = "";
                object.token = "";
            }
            if (message.loginType != null && Object.hasOwnProperty.call(message, "loginType"))
                object.loginType = options.enums === String ? $root.proto.LoginType[message.loginType] === undefined ? message.loginType : $root.proto.LoginType[message.loginType] : message.loginType;
            if (message.loginName != null && Object.hasOwnProperty.call(message, "loginName"))
                object.loginName = message.loginName;
            if (message.token != null && Object.hasOwnProperty.call(message, "token"))
                object.token = message.token;
            return object;
        };

        /**
         * Converts this AccountLoginReq to JSON.
         * @function toJSON
         * @memberof proto.AccountLoginReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        AccountLoginReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for AccountLoginReq
         * @function getTypeUrl
         * @memberof proto.AccountLoginReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        AccountLoginReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.AccountLoginReq";
        };

        return AccountLoginReq;
    })();

    proto.AccountLoginResp = (function() {

        /**
         * Properties of an AccountLoginResp.
         * @memberof proto
         * @interface IAccountLoginResp
         * @property {string|null} [accountId] AccountLoginResp accountId
         * @property {proto.ISectorInfo|null} [defaultSector] AccountLoginResp defaultSector
         */

        /**
         * Constructs a new AccountLoginResp.
         * @memberof proto
         * @classdesc Represents an AccountLoginResp.
         * @implements IAccountLoginResp
         * @constructor
         * @param {proto.IAccountLoginResp=} [properties] Properties to set
         */
        function AccountLoginResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * AccountLoginResp accountId.
         * @member {string} accountId
         * @memberof proto.AccountLoginResp
         * @instance
         */
        AccountLoginResp.prototype.accountId = "";

        /**
         * AccountLoginResp defaultSector.
         * @member {proto.ISectorInfo|null|undefined} defaultSector
         * @memberof proto.AccountLoginResp
         * @instance
         */
        AccountLoginResp.prototype.defaultSector = null;

        /**
         * Creates a new AccountLoginResp instance using the specified properties.
         * @function create
         * @memberof proto.AccountLoginResp
         * @static
         * @param {proto.IAccountLoginResp=} [properties] Properties to set
         * @returns {proto.AccountLoginResp} AccountLoginResp instance
         */
        AccountLoginResp.create = function create(properties) {
            return new AccountLoginResp(properties);
        };

        /**
         * Encodes the specified AccountLoginResp message. Does not implicitly {@link proto.AccountLoginResp.verify|verify} messages.
         * @function encode
         * @memberof proto.AccountLoginResp
         * @static
         * @param {proto.IAccountLoginResp} message AccountLoginResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AccountLoginResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.accountId != null && Object.hasOwnProperty.call(message, "accountId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.accountId);
            if (message.defaultSector != null && Object.hasOwnProperty.call(message, "defaultSector"))
                $root.proto.SectorInfo.encode(message.defaultSector, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified AccountLoginResp message, length delimited. Does not implicitly {@link proto.AccountLoginResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.AccountLoginResp
         * @static
         * @param {proto.IAccountLoginResp} message AccountLoginResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AccountLoginResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes an AccountLoginResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.AccountLoginResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.AccountLoginResp} AccountLoginResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AccountLoginResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.AccountLoginResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.accountId = reader.string();
                        break;
                    }
                case 2: {
                        message.defaultSector = $root.proto.SectorInfo.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes an AccountLoginResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.AccountLoginResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.AccountLoginResp} AccountLoginResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AccountLoginResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an AccountLoginResp message.
         * @function verify
         * @memberof proto.AccountLoginResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        AccountLoginResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.accountId != null && Object.hasOwnProperty.call(message, "accountId"))
                if (!$util.isString(message.accountId))
                    return "accountId: string expected";
            if (message.defaultSector != null && Object.hasOwnProperty.call(message, "defaultSector")) {
                let error = $root.proto.SectorInfo.verify(message.defaultSector, long + 1);
                if (error)
                    return "defaultSector." + error;
            }
            return null;
        };

        /**
         * Creates an AccountLoginResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.AccountLoginResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.AccountLoginResp} AccountLoginResp
         */
        AccountLoginResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.AccountLoginResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.AccountLoginResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.AccountLoginResp();
            if (object.accountId != null)
                message.accountId = String(object.accountId);
            if (object.defaultSector != null) {
                if (!$util.isObject(object.defaultSector))
                    throw TypeError(".proto.AccountLoginResp.defaultSector: object expected");
                message.defaultSector = $root.proto.SectorInfo.fromObject(object.defaultSector, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from an AccountLoginResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.AccountLoginResp
         * @static
         * @param {proto.AccountLoginResp} message AccountLoginResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        AccountLoginResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.accountId = "";
                object.defaultSector = null;
            }
            if (message.accountId != null && Object.hasOwnProperty.call(message, "accountId"))
                object.accountId = message.accountId;
            if (message.defaultSector != null && Object.hasOwnProperty.call(message, "defaultSector"))
                object.defaultSector = $root.proto.SectorInfo.toObject(message.defaultSector, options, q + 1);
            return object;
        };

        /**
         * Converts this AccountLoginResp to JSON.
         * @function toJSON
         * @memberof proto.AccountLoginResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        AccountLoginResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for AccountLoginResp
         * @function getTypeUrl
         * @memberof proto.AccountLoginResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        AccountLoginResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.AccountLoginResp";
        };

        return AccountLoginResp;
    })();

    proto.SectorListReq = (function() {

        /**
         * Properties of a SectorListReq.
         * @memberof proto
         * @interface ISectorListReq
         */

        /**
         * Constructs a new SectorListReq.
         * @memberof proto
         * @classdesc Represents a SectorListReq.
         * @implements ISectorListReq
         * @constructor
         * @param {proto.ISectorListReq=} [properties] Properties to set
         */
        function SectorListReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new SectorListReq instance using the specified properties.
         * @function create
         * @memberof proto.SectorListReq
         * @static
         * @param {proto.ISectorListReq=} [properties] Properties to set
         * @returns {proto.SectorListReq} SectorListReq instance
         */
        SectorListReq.create = function create(properties) {
            return new SectorListReq(properties);
        };

        /**
         * Encodes the specified SectorListReq message. Does not implicitly {@link proto.SectorListReq.verify|verify} messages.
         * @function encode
         * @memberof proto.SectorListReq
         * @static
         * @param {proto.ISectorListReq} message SectorListReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SectorListReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            return writer;
        };

        /**
         * Encodes the specified SectorListReq message, length delimited. Does not implicitly {@link proto.SectorListReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.SectorListReq
         * @static
         * @param {proto.ISectorListReq} message SectorListReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SectorListReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a SectorListReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.SectorListReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.SectorListReq} SectorListReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SectorListReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.SectorListReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a SectorListReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.SectorListReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.SectorListReq} SectorListReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SectorListReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SectorListReq message.
         * @function verify
         * @memberof proto.SectorListReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SectorListReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            return null;
        };

        /**
         * Creates a SectorListReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.SectorListReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.SectorListReq} SectorListReq
         */
        SectorListReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.SectorListReq)
                return object;
            return new $root.proto.SectorListReq();
        };

        /**
         * Creates a plain object from a SectorListReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.SectorListReq
         * @static
         * @param {proto.SectorListReq} message SectorListReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SectorListReq.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this SectorListReq to JSON.
         * @function toJSON
         * @memberof proto.SectorListReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SectorListReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for SectorListReq
         * @function getTypeUrl
         * @memberof proto.SectorListReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SectorListReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.SectorListReq";
        };

        return SectorListReq;
    })();

    proto.SectorListResp = (function() {

        /**
         * Properties of a SectorListResp.
         * @memberof proto
         * @interface ISectorListResp
         * @property {Array.<proto.ISectorInfo>|null} [sectors] SectorListResp sectors
         */

        /**
         * Constructs a new SectorListResp.
         * @memberof proto
         * @classdesc Represents a SectorListResp.
         * @implements ISectorListResp
         * @constructor
         * @param {proto.ISectorListResp=} [properties] Properties to set
         */
        function SectorListResp(properties) {
            this.sectors = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SectorListResp sectors.
         * @member {Array.<proto.ISectorInfo>} sectors
         * @memberof proto.SectorListResp
         * @instance
         */
        SectorListResp.prototype.sectors = $util.emptyArray;

        /**
         * Creates a new SectorListResp instance using the specified properties.
         * @function create
         * @memberof proto.SectorListResp
         * @static
         * @param {proto.ISectorListResp=} [properties] Properties to set
         * @returns {proto.SectorListResp} SectorListResp instance
         */
        SectorListResp.create = function create(properties) {
            return new SectorListResp(properties);
        };

        /**
         * Encodes the specified SectorListResp message. Does not implicitly {@link proto.SectorListResp.verify|verify} messages.
         * @function encode
         * @memberof proto.SectorListResp
         * @static
         * @param {proto.ISectorListResp} message SectorListResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SectorListResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.sectors != null && message.sectors.length)
                for (let i = 0; i < message.sectors.length; ++i)
                    $root.proto.SectorInfo.encode(message.sectors[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified SectorListResp message, length delimited. Does not implicitly {@link proto.SectorListResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.SectorListResp
         * @static
         * @param {proto.ISectorListResp} message SectorListResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SectorListResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a SectorListResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.SectorListResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.SectorListResp} SectorListResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SectorListResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.SectorListResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        if (!(message.sectors && message.sectors.length))
                            message.sectors = [];
                        message.sectors.push($root.proto.SectorInfo.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a SectorListResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.SectorListResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.SectorListResp} SectorListResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SectorListResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SectorListResp message.
         * @function verify
         * @memberof proto.SectorListResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SectorListResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.sectors != null && Object.hasOwnProperty.call(message, "sectors")) {
                if (!Array.isArray(message.sectors))
                    return "sectors: array expected";
                for (let i = 0; i < message.sectors.length; ++i) {
                    let error = $root.proto.SectorInfo.verify(message.sectors[i], long + 1);
                    if (error)
                        return "sectors." + error;
                }
            }
            return null;
        };

        /**
         * Creates a SectorListResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.SectorListResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.SectorListResp} SectorListResp
         */
        SectorListResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.SectorListResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.SectorListResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.SectorListResp();
            if (object.sectors) {
                if (!Array.isArray(object.sectors))
                    throw TypeError(".proto.SectorListResp.sectors: array expected");
                message.sectors = [];
                for (let i = 0; i < object.sectors.length; ++i) {
                    if (!$util.isObject(object.sectors[i]))
                        throw TypeError(".proto.SectorListResp.sectors: object expected");
                    message.sectors[i] = $root.proto.SectorInfo.fromObject(object.sectors[i], long + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a SectorListResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.SectorListResp
         * @static
         * @param {proto.SectorListResp} message SectorListResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SectorListResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.sectors = [];
            if (message.sectors && message.sectors.length) {
                object.sectors = [];
                for (let j = 0; j < message.sectors.length; ++j)
                    object.sectors[j] = $root.proto.SectorInfo.toObject(message.sectors[j], options, q + 1);
            }
            return object;
        };

        /**
         * Converts this SectorListResp to JSON.
         * @function toJSON
         * @memberof proto.SectorListResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SectorListResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for SectorListResp
         * @function getTypeUrl
         * @memberof proto.SectorListResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SectorListResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.SectorListResp";
        };

        return SectorListResp;
    })();

    proto.PlayerLoginReq = (function() {

        /**
         * Properties of a PlayerLoginReq.
         * @memberof proto
         * @interface IPlayerLoginReq
         * @property {number|null} [sectorId] PlayerLoginReq sectorId
         */

        /**
         * Constructs a new PlayerLoginReq.
         * @memberof proto
         * @classdesc Represents a PlayerLoginReq.
         * @implements IPlayerLoginReq
         * @constructor
         * @param {proto.IPlayerLoginReq=} [properties] Properties to set
         */
        function PlayerLoginReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayerLoginReq sectorId.
         * @member {number} sectorId
         * @memberof proto.PlayerLoginReq
         * @instance
         */
        PlayerLoginReq.prototype.sectorId = 0;

        /**
         * Creates a new PlayerLoginReq instance using the specified properties.
         * @function create
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {proto.IPlayerLoginReq=} [properties] Properties to set
         * @returns {proto.PlayerLoginReq} PlayerLoginReq instance
         */
        PlayerLoginReq.create = function create(properties) {
            return new PlayerLoginReq(properties);
        };

        /**
         * Encodes the specified PlayerLoginReq message. Does not implicitly {@link proto.PlayerLoginReq.verify|verify} messages.
         * @function encode
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {proto.IPlayerLoginReq} message PlayerLoginReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerLoginReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.sectorId);
            return writer;
        };

        /**
         * Encodes the specified PlayerLoginReq message, length delimited. Does not implicitly {@link proto.PlayerLoginReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {proto.IPlayerLoginReq} message PlayerLoginReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerLoginReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a PlayerLoginReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.PlayerLoginReq} PlayerLoginReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerLoginReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.PlayerLoginReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.sectorId = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a PlayerLoginReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.PlayerLoginReq} PlayerLoginReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerLoginReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlayerLoginReq message.
         * @function verify
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlayerLoginReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                if (!$util.isInteger(message.sectorId))
                    return "sectorId: integer expected";
            return null;
        };

        /**
         * Creates a PlayerLoginReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.PlayerLoginReq} PlayerLoginReq
         */
        PlayerLoginReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.PlayerLoginReq)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.PlayerLoginReq: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.PlayerLoginReq();
            if (object.sectorId != null)
                message.sectorId = object.sectorId | 0;
            return message;
        };

        /**
         * Creates a plain object from a PlayerLoginReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {proto.PlayerLoginReq} message PlayerLoginReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PlayerLoginReq.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.sectorId = 0;
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                object.sectorId = message.sectorId;
            return object;
        };

        /**
         * Converts this PlayerLoginReq to JSON.
         * @function toJSON
         * @memberof proto.PlayerLoginReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PlayerLoginReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PlayerLoginReq
         * @function getTypeUrl
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PlayerLoginReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.PlayerLoginReq";
        };

        return PlayerLoginReq;
    })();

    proto.PlayerLoginResp = (function() {

        /**
         * Properties of a PlayerLoginResp.
         * @memberof proto
         * @interface IPlayerLoginResp
         * @property {proto.ErrorCode|null} [code] PlayerLoginResp code
         * @property {proto.IPlayerBrief|null} [player] PlayerLoginResp player
         * @property {number|null} [sectorId] PlayerLoginResp sectorId
         * @property {number|Long|null} [serverTime] PlayerLoginResp serverTime
         */

        /**
         * Constructs a new PlayerLoginResp.
         * @memberof proto
         * @classdesc Represents a PlayerLoginResp.
         * @implements IPlayerLoginResp
         * @constructor
         * @param {proto.IPlayerLoginResp=} [properties] Properties to set
         */
        function PlayerLoginResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayerLoginResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.PlayerLoginResp
         * @instance
         */
        PlayerLoginResp.prototype.code = 0;

        /**
         * PlayerLoginResp player.
         * @member {proto.IPlayerBrief|null|undefined} player
         * @memberof proto.PlayerLoginResp
         * @instance
         */
        PlayerLoginResp.prototype.player = null;

        /**
         * PlayerLoginResp sectorId.
         * @member {number} sectorId
         * @memberof proto.PlayerLoginResp
         * @instance
         */
        PlayerLoginResp.prototype.sectorId = 0;

        /**
         * PlayerLoginResp serverTime.
         * @member {number|Long} serverTime
         * @memberof proto.PlayerLoginResp
         * @instance
         */
        PlayerLoginResp.prototype.serverTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new PlayerLoginResp instance using the specified properties.
         * @function create
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {proto.IPlayerLoginResp=} [properties] Properties to set
         * @returns {proto.PlayerLoginResp} PlayerLoginResp instance
         */
        PlayerLoginResp.create = function create(properties) {
            return new PlayerLoginResp(properties);
        };

        /**
         * Encodes the specified PlayerLoginResp message. Does not implicitly {@link proto.PlayerLoginResp.verify|verify} messages.
         * @function encode
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {proto.IPlayerLoginResp} message PlayerLoginResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerLoginResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.player != null && Object.hasOwnProperty.call(message, "player"))
                $root.proto.PlayerBrief.encode(message.player, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.sectorId);
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.serverTime);
            return writer;
        };

        /**
         * Encodes the specified PlayerLoginResp message, length delimited. Does not implicitly {@link proto.PlayerLoginResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {proto.IPlayerLoginResp} message PlayerLoginResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerLoginResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a PlayerLoginResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.PlayerLoginResp} PlayerLoginResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerLoginResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.PlayerLoginResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.player = $root.proto.PlayerBrief.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 3: {
                        message.sectorId = reader.int32();
                        break;
                    }
                case 4: {
                        message.serverTime = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a PlayerLoginResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.PlayerLoginResp} PlayerLoginResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerLoginResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlayerLoginResp message.
         * @function verify
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlayerLoginResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 100:
                case 101:
                case 102:
                case 200:
                case 201:
                case 202:
                case 203:
                case 300:
                case 301:
                case 302:
                case 303:
                case 304:
                case 305:
                case 306:
                case 400:
                case 401:
                case 403:
                case 800:
                case 801:
                case 900:
                    break;
                }
            if (message.player != null && Object.hasOwnProperty.call(message, "player")) {
                let error = $root.proto.PlayerBrief.verify(message.player, long + 1);
                if (error)
                    return "player." + error;
            }
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                if (!$util.isInteger(message.sectorId))
                    return "sectorId: integer expected";
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                if (!$util.isInteger(message.serverTime) && !(message.serverTime && $util.isInteger(message.serverTime.low) && $util.isInteger(message.serverTime.high)))
                    return "serverTime: integer|Long expected";
            return null;
        };

        /**
         * Creates a PlayerLoginResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.PlayerLoginResp} PlayerLoginResp
         */
        PlayerLoginResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.PlayerLoginResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.PlayerLoginResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.PlayerLoginResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrUnknown":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServerBusy":
            case 4:
                message.code = 4;
                break;
            case "LoginAlreadyLogin":
            case 100:
                message.code = 100;
                break;
            case "LoginInvalidAccount":
            case 101:
                message.code = 101;
                break;
            case "LoginSectorNotFound":
            case 102:
                message.code = 102;
                break;
            case "BeanNotEnough":
            case 200:
                message.code = 200;
                break;
            case "MatchAlreadyInQueue":
            case 201:
                message.code = 201;
                break;
            case "MatchNotInQueue":
            case 202:
                message.code = 202;
                break;
            case "MatchAlreadyInRoom":
            case 203:
                message.code = 203;
                break;
            case "GomokuRoomNotFound":
            case 300:
                message.code = 300;
                break;
            case "GomokuNotYourTurn":
            case 301:
                message.code = 301;
                break;
            case "GomokuCellOccupied":
            case 302:
                message.code = 302;
                break;
            case "GomokuOutOfBounds":
            case 303:
                message.code = 303;
                break;
            case "GomokuAlreadyFinished":
            case 304:
                message.code = 304;
                break;
            case "GomokuDrawAlreadyPending":
            case 305:
                message.code = 305;
                break;
            case "GomokuDrawNoPending":
            case 306:
                message.code = 306;
                break;
            case "ChatEmptyContent":
            case 400:
                message.code = 400;
                break;
            case "ChatTooLong":
            case 401:
                message.code = 401;
                break;
            case "ChatNotInRoom":
            case 403:
                message.code = 403;
                break;
            case "ShopDailyLimit":
            case 800:
                message.code = 800;
                break;
            case "ShopOfferChanged":
            case 801:
                message.code = 801;
                break;
            case "GomokuReplayUnavailable":
            case 900:
                message.code = 900;
                break;
            }
            if (object.player != null) {
                if (!$util.isObject(object.player))
                    throw TypeError(".proto.PlayerLoginResp.player: object expected");
                message.player = $root.proto.PlayerBrief.fromObject(object.player, long + 1);
            }
            if (object.sectorId != null)
                message.sectorId = object.sectorId | 0;
            if (object.serverTime != null)
                if ($util.Long)
                    message.serverTime = $util.Long.fromValue(object.serverTime, false);
                else if (typeof object.serverTime === "string")
                    message.serverTime = parseInt(object.serverTime, 10);
                else if (typeof object.serverTime === "number")
                    message.serverTime = object.serverTime;
                else if (typeof object.serverTime === "object")
                    message.serverTime = new $util.LongBits(object.serverTime.low >>> 0, object.serverTime.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a PlayerLoginResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {proto.PlayerLoginResp} message PlayerLoginResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PlayerLoginResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.code = options.enums === String ? "ErrOk" : 0;
                object.player = null;
                object.sectorId = 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.serverTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.serverTime = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            if (message.player != null && Object.hasOwnProperty.call(message, "player"))
                object.player = $root.proto.PlayerBrief.toObject(message.player, options, q + 1);
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                object.sectorId = message.sectorId;
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.serverTime = typeof message.serverTime === "number" ? BigInt(message.serverTime) : $util.Long.fromBits(message.serverTime.low >>> 0, message.serverTime.high >>> 0, false).toBigInt();
                else if (typeof message.serverTime === "number")
                    object.serverTime = options.longs === String ? String(message.serverTime) : message.serverTime;
                else
                    object.serverTime = options.longs === String ? $util.Long.prototype.toString.call(message.serverTime) : options.longs === Number ? new $util.LongBits(message.serverTime.low >>> 0, message.serverTime.high >>> 0).toNumber() : message.serverTime;
            return object;
        };

        /**
         * Converts this PlayerLoginResp to JSON.
         * @function toJSON
         * @memberof proto.PlayerLoginResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PlayerLoginResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PlayerLoginResp
         * @function getTypeUrl
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PlayerLoginResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.PlayerLoginResp";
        };

        return PlayerLoginResp;
    })();

    proto.GameTimeSyncPush = (function() {

        /**
         * Properties of a GameTimeSyncPush.
         * @memberof proto
         * @interface IGameTimeSyncPush
         * @property {number|Long|null} [serverTime] GameTimeSyncPush serverTime
         */

        /**
         * Constructs a new GameTimeSyncPush.
         * @memberof proto
         * @classdesc Represents a GameTimeSyncPush.
         * @implements IGameTimeSyncPush
         * @constructor
         * @param {proto.IGameTimeSyncPush=} [properties] Properties to set
         */
        function GameTimeSyncPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GameTimeSyncPush serverTime.
         * @member {number|Long} serverTime
         * @memberof proto.GameTimeSyncPush
         * @instance
         */
        GameTimeSyncPush.prototype.serverTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new GameTimeSyncPush instance using the specified properties.
         * @function create
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {proto.IGameTimeSyncPush=} [properties] Properties to set
         * @returns {proto.GameTimeSyncPush} GameTimeSyncPush instance
         */
        GameTimeSyncPush.create = function create(properties) {
            return new GameTimeSyncPush(properties);
        };

        /**
         * Encodes the specified GameTimeSyncPush message. Does not implicitly {@link proto.GameTimeSyncPush.verify|verify} messages.
         * @function encode
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {proto.IGameTimeSyncPush} message GameTimeSyncPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GameTimeSyncPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.serverTime);
            return writer;
        };

        /**
         * Encodes the specified GameTimeSyncPush message, length delimited. Does not implicitly {@link proto.GameTimeSyncPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {proto.IGameTimeSyncPush} message GameTimeSyncPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GameTimeSyncPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GameTimeSyncPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GameTimeSyncPush} GameTimeSyncPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GameTimeSyncPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GameTimeSyncPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.serverTime = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GameTimeSyncPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GameTimeSyncPush} GameTimeSyncPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GameTimeSyncPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GameTimeSyncPush message.
         * @function verify
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GameTimeSyncPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                if (!$util.isInteger(message.serverTime) && !(message.serverTime && $util.isInteger(message.serverTime.low) && $util.isInteger(message.serverTime.high)))
                    return "serverTime: integer|Long expected";
            return null;
        };

        /**
         * Creates a GameTimeSyncPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GameTimeSyncPush} GameTimeSyncPush
         */
        GameTimeSyncPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GameTimeSyncPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GameTimeSyncPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GameTimeSyncPush();
            if (object.serverTime != null)
                if ($util.Long)
                    message.serverTime = $util.Long.fromValue(object.serverTime, false);
                else if (typeof object.serverTime === "string")
                    message.serverTime = parseInt(object.serverTime, 10);
                else if (typeof object.serverTime === "number")
                    message.serverTime = object.serverTime;
                else if (typeof object.serverTime === "object")
                    message.serverTime = new $util.LongBits(object.serverTime.low >>> 0, object.serverTime.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a GameTimeSyncPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {proto.GameTimeSyncPush} message GameTimeSyncPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GameTimeSyncPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.serverTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.serverTime = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.serverTime = typeof message.serverTime === "number" ? BigInt(message.serverTime) : $util.Long.fromBits(message.serverTime.low >>> 0, message.serverTime.high >>> 0, false).toBigInt();
                else if (typeof message.serverTime === "number")
                    object.serverTime = options.longs === String ? String(message.serverTime) : message.serverTime;
                else
                    object.serverTime = options.longs === String ? $util.Long.prototype.toString.call(message.serverTime) : options.longs === Number ? new $util.LongBits(message.serverTime.low >>> 0, message.serverTime.high >>> 0).toNumber() : message.serverTime;
            return object;
        };

        /**
         * Converts this GameTimeSyncPush to JSON.
         * @function toJSON
         * @memberof proto.GameTimeSyncPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GameTimeSyncPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GameTimeSyncPush
         * @function getTypeUrl
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GameTimeSyncPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GameTimeSyncPush";
        };

        return GameTimeSyncPush;
    })();

    proto.AccountFailPush = (function() {

        /**
         * Properties of an AccountFailPush.
         * @memberof proto
         * @interface IAccountFailPush
         * @property {proto.ErrorCode|null} [code] AccountFailPush code
         * @property {string|null} [message] AccountFailPush message
         */

        /**
         * Constructs a new AccountFailPush.
         * @memberof proto
         * @classdesc Represents an AccountFailPush.
         * @implements IAccountFailPush
         * @constructor
         * @param {proto.IAccountFailPush=} [properties] Properties to set
         */
        function AccountFailPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * AccountFailPush code.
         * @member {proto.ErrorCode} code
         * @memberof proto.AccountFailPush
         * @instance
         */
        AccountFailPush.prototype.code = 0;

        /**
         * AccountFailPush message.
         * @member {string} message
         * @memberof proto.AccountFailPush
         * @instance
         */
        AccountFailPush.prototype.message = "";

        /**
         * Creates a new AccountFailPush instance using the specified properties.
         * @function create
         * @memberof proto.AccountFailPush
         * @static
         * @param {proto.IAccountFailPush=} [properties] Properties to set
         * @returns {proto.AccountFailPush} AccountFailPush instance
         */
        AccountFailPush.create = function create(properties) {
            return new AccountFailPush(properties);
        };

        /**
         * Encodes the specified AccountFailPush message. Does not implicitly {@link proto.AccountFailPush.verify|verify} messages.
         * @function encode
         * @memberof proto.AccountFailPush
         * @static
         * @param {proto.IAccountFailPush} message AccountFailPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AccountFailPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.message);
            return writer;
        };

        /**
         * Encodes the specified AccountFailPush message, length delimited. Does not implicitly {@link proto.AccountFailPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.AccountFailPush
         * @static
         * @param {proto.IAccountFailPush} message AccountFailPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AccountFailPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes an AccountFailPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.AccountFailPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.AccountFailPush} AccountFailPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AccountFailPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.AccountFailPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.message = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes an AccountFailPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.AccountFailPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.AccountFailPush} AccountFailPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AccountFailPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an AccountFailPush message.
         * @function verify
         * @memberof proto.AccountFailPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        AccountFailPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 100:
                case 101:
                case 102:
                case 200:
                case 201:
                case 202:
                case 203:
                case 300:
                case 301:
                case 302:
                case 303:
                case 304:
                case 305:
                case 306:
                case 400:
                case 401:
                case 403:
                case 800:
                case 801:
                case 900:
                    break;
                }
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                if (!$util.isString(message.message))
                    return "message: string expected";
            return null;
        };

        /**
         * Creates an AccountFailPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.AccountFailPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.AccountFailPush} AccountFailPush
         */
        AccountFailPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.AccountFailPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.AccountFailPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.AccountFailPush();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrUnknown":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServerBusy":
            case 4:
                message.code = 4;
                break;
            case "LoginAlreadyLogin":
            case 100:
                message.code = 100;
                break;
            case "LoginInvalidAccount":
            case 101:
                message.code = 101;
                break;
            case "LoginSectorNotFound":
            case 102:
                message.code = 102;
                break;
            case "BeanNotEnough":
            case 200:
                message.code = 200;
                break;
            case "MatchAlreadyInQueue":
            case 201:
                message.code = 201;
                break;
            case "MatchNotInQueue":
            case 202:
                message.code = 202;
                break;
            case "MatchAlreadyInRoom":
            case 203:
                message.code = 203;
                break;
            case "GomokuRoomNotFound":
            case 300:
                message.code = 300;
                break;
            case "GomokuNotYourTurn":
            case 301:
                message.code = 301;
                break;
            case "GomokuCellOccupied":
            case 302:
                message.code = 302;
                break;
            case "GomokuOutOfBounds":
            case 303:
                message.code = 303;
                break;
            case "GomokuAlreadyFinished":
            case 304:
                message.code = 304;
                break;
            case "GomokuDrawAlreadyPending":
            case 305:
                message.code = 305;
                break;
            case "GomokuDrawNoPending":
            case 306:
                message.code = 306;
                break;
            case "ChatEmptyContent":
            case 400:
                message.code = 400;
                break;
            case "ChatTooLong":
            case 401:
                message.code = 401;
                break;
            case "ChatNotInRoom":
            case 403:
                message.code = 403;
                break;
            case "ShopDailyLimit":
            case 800:
                message.code = 800;
                break;
            case "ShopOfferChanged":
            case 801:
                message.code = 801;
                break;
            case "GomokuReplayUnavailable":
            case 900:
                message.code = 900;
                break;
            }
            if (object.message != null)
                message.message = String(object.message);
            return message;
        };

        /**
         * Creates a plain object from an AccountFailPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.AccountFailPush
         * @static
         * @param {proto.AccountFailPush} message AccountFailPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        AccountFailPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.code = options.enums === String ? "ErrOk" : 0;
                object.message = "";
            }
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                object.message = message.message;
            return object;
        };

        /**
         * Converts this AccountFailPush to JSON.
         * @function toJSON
         * @memberof proto.AccountFailPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        AccountFailPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for AccountFailPush
         * @function getTypeUrl
         * @memberof proto.AccountFailPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        AccountFailPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.AccountFailPush";
        };

        return AccountFailPush;
    })();

    proto.AccountLogoutPush = (function() {

        /**
         * Properties of an AccountLogoutPush.
         * @memberof proto
         * @interface IAccountLogoutPush
         * @property {proto.LogoutReason|null} [reason] AccountLogoutPush reason
         * @property {string|null} [message] AccountLogoutPush message
         */

        /**
         * Constructs a new AccountLogoutPush.
         * @memberof proto
         * @classdesc Represents an AccountLogoutPush.
         * @implements IAccountLogoutPush
         * @constructor
         * @param {proto.IAccountLogoutPush=} [properties] Properties to set
         */
        function AccountLogoutPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * AccountLogoutPush reason.
         * @member {proto.LogoutReason} reason
         * @memberof proto.AccountLogoutPush
         * @instance
         */
        AccountLogoutPush.prototype.reason = 0;

        /**
         * AccountLogoutPush message.
         * @member {string} message
         * @memberof proto.AccountLogoutPush
         * @instance
         */
        AccountLogoutPush.prototype.message = "";

        /**
         * Creates a new AccountLogoutPush instance using the specified properties.
         * @function create
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {proto.IAccountLogoutPush=} [properties] Properties to set
         * @returns {proto.AccountLogoutPush} AccountLogoutPush instance
         */
        AccountLogoutPush.create = function create(properties) {
            return new AccountLogoutPush(properties);
        };

        /**
         * Encodes the specified AccountLogoutPush message. Does not implicitly {@link proto.AccountLogoutPush.verify|verify} messages.
         * @function encode
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {proto.IAccountLogoutPush} message AccountLogoutPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AccountLogoutPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.reason);
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.message);
            return writer;
        };

        /**
         * Encodes the specified AccountLogoutPush message, length delimited. Does not implicitly {@link proto.AccountLogoutPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {proto.IAccountLogoutPush} message AccountLogoutPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AccountLogoutPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes an AccountLogoutPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.AccountLogoutPush} AccountLogoutPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AccountLogoutPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.AccountLogoutPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.reason = reader.int32();
                        break;
                    }
                case 2: {
                        message.message = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes an AccountLogoutPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.AccountLogoutPush} AccountLogoutPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AccountLogoutPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an AccountLogoutPush message.
         * @function verify
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        AccountLogoutPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                switch (message.reason) {
                default:
                    return "reason: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                    break;
                }
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                if (!$util.isString(message.message))
                    return "message: string expected";
            return null;
        };

        /**
         * Creates an AccountLogoutPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.AccountLogoutPush} AccountLogoutPush
         */
        AccountLogoutPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.AccountLogoutPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.AccountLogoutPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.AccountLogoutPush();
            switch (object.reason) {
            default:
                if (typeof object.reason === "number") {
                    message.reason = object.reason;
                    break;
                }
                break;
            case "LogoutNormal":
            case 0:
                message.reason = 0;
                break;
            case "LogoutOtherLogin":
            case 1:
                message.reason = 1;
                break;
            case "LogoutServerShutdown":
            case 2:
                message.reason = 2;
                break;
            case "LogoutTimeout":
            case 3:
                message.reason = 3;
                break;
            }
            if (object.message != null)
                message.message = String(object.message);
            return message;
        };

        /**
         * Creates a plain object from an AccountLogoutPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {proto.AccountLogoutPush} message AccountLogoutPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        AccountLogoutPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.reason = options.enums === String ? "LogoutNormal" : 0;
                object.message = "";
            }
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                object.reason = options.enums === String ? $root.proto.LogoutReason[message.reason] === undefined ? message.reason : $root.proto.LogoutReason[message.reason] : message.reason;
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                object.message = message.message;
            return object;
        };

        /**
         * Converts this AccountLogoutPush to JSON.
         * @function toJSON
         * @memberof proto.AccountLogoutPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        AccountLogoutPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for AccountLogoutPush
         * @function getTypeUrl
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        AccountLogoutPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.AccountLogoutPush";
        };

        return AccountLogoutPush;
    })();

    proto.PlayerLoginFinishPush = (function() {

        /**
         * Properties of a PlayerLoginFinishPush.
         * @memberof proto
         * @interface IPlayerLoginFinishPush
         * @property {number|Long|null} [playerId] PlayerLoginFinishPush playerId
         * @property {boolean|null} [inRoom] PlayerLoginFinishPush inRoom
         * @property {number|Long|null} [roomId] PlayerLoginFinishPush roomId
         */

        /**
         * Constructs a new PlayerLoginFinishPush.
         * @memberof proto
         * @classdesc Represents a PlayerLoginFinishPush.
         * @implements IPlayerLoginFinishPush
         * @constructor
         * @param {proto.IPlayerLoginFinishPush=} [properties] Properties to set
         */
        function PlayerLoginFinishPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayerLoginFinishPush playerId.
         * @member {number|Long} playerId
         * @memberof proto.PlayerLoginFinishPush
         * @instance
         */
        PlayerLoginFinishPush.prototype.playerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PlayerLoginFinishPush inRoom.
         * @member {boolean} inRoom
         * @memberof proto.PlayerLoginFinishPush
         * @instance
         */
        PlayerLoginFinishPush.prototype.inRoom = false;

        /**
         * PlayerLoginFinishPush roomId.
         * @member {number|Long} roomId
         * @memberof proto.PlayerLoginFinishPush
         * @instance
         */
        PlayerLoginFinishPush.prototype.roomId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new PlayerLoginFinishPush instance using the specified properties.
         * @function create
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {proto.IPlayerLoginFinishPush=} [properties] Properties to set
         * @returns {proto.PlayerLoginFinishPush} PlayerLoginFinishPush instance
         */
        PlayerLoginFinishPush.create = function create(properties) {
            return new PlayerLoginFinishPush(properties);
        };

        /**
         * Encodes the specified PlayerLoginFinishPush message. Does not implicitly {@link proto.PlayerLoginFinishPush.verify|verify} messages.
         * @function encode
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {proto.IPlayerLoginFinishPush} message PlayerLoginFinishPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerLoginFinishPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.playerId);
            if (message.inRoom != null && Object.hasOwnProperty.call(message, "inRoom"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.inRoom);
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.roomId);
            return writer;
        };

        /**
         * Encodes the specified PlayerLoginFinishPush message, length delimited. Does not implicitly {@link proto.PlayerLoginFinishPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {proto.IPlayerLoginFinishPush} message PlayerLoginFinishPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerLoginFinishPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a PlayerLoginFinishPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.PlayerLoginFinishPush} PlayerLoginFinishPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerLoginFinishPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.PlayerLoginFinishPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.playerId = reader.int64();
                        break;
                    }
                case 2: {
                        message.inRoom = reader.bool();
                        break;
                    }
                case 3: {
                        message.roomId = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a PlayerLoginFinishPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.PlayerLoginFinishPush} PlayerLoginFinishPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerLoginFinishPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlayerLoginFinishPush message.
         * @function verify
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlayerLoginFinishPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (!$util.isInteger(message.playerId) && !(message.playerId && $util.isInteger(message.playerId.low) && $util.isInteger(message.playerId.high)))
                    return "playerId: integer|Long expected";
            if (message.inRoom != null && Object.hasOwnProperty.call(message, "inRoom"))
                if (typeof message.inRoom !== "boolean")
                    return "inRoom: boolean expected";
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (!$util.isInteger(message.roomId) && !(message.roomId && $util.isInteger(message.roomId.low) && $util.isInteger(message.roomId.high)))
                    return "roomId: integer|Long expected";
            return null;
        };

        /**
         * Creates a PlayerLoginFinishPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.PlayerLoginFinishPush} PlayerLoginFinishPush
         */
        PlayerLoginFinishPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.PlayerLoginFinishPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.PlayerLoginFinishPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.PlayerLoginFinishPush();
            if (object.playerId != null)
                if ($util.Long)
                    message.playerId = $util.Long.fromValue(object.playerId, false);
                else if (typeof object.playerId === "string")
                    message.playerId = parseInt(object.playerId, 10);
                else if (typeof object.playerId === "number")
                    message.playerId = object.playerId;
                else if (typeof object.playerId === "object")
                    message.playerId = new $util.LongBits(object.playerId.low >>> 0, object.playerId.high >>> 0).toNumber();
            if (object.inRoom != null)
                message.inRoom = Boolean(object.inRoom);
            if (object.roomId != null)
                if ($util.Long)
                    message.roomId = $util.Long.fromValue(object.roomId, false);
                else if (typeof object.roomId === "string")
                    message.roomId = parseInt(object.roomId, 10);
                else if (typeof object.roomId === "number")
                    message.roomId = object.roomId;
                else if (typeof object.roomId === "object")
                    message.roomId = new $util.LongBits(object.roomId.low >>> 0, object.roomId.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a PlayerLoginFinishPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {proto.PlayerLoginFinishPush} message PlayerLoginFinishPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PlayerLoginFinishPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.playerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.playerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.inRoom = false;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.roomId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.roomId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.playerId = typeof message.playerId === "number" ? BigInt(message.playerId) : $util.Long.fromBits(message.playerId.low >>> 0, message.playerId.high >>> 0, false).toBigInt();
                else if (typeof message.playerId === "number")
                    object.playerId = options.longs === String ? String(message.playerId) : message.playerId;
                else
                    object.playerId = options.longs === String ? $util.Long.prototype.toString.call(message.playerId) : options.longs === Number ? new $util.LongBits(message.playerId.low >>> 0, message.playerId.high >>> 0).toNumber() : message.playerId;
            if (message.inRoom != null && Object.hasOwnProperty.call(message, "inRoom"))
                object.inRoom = message.inRoom;
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.roomId = typeof message.roomId === "number" ? BigInt(message.roomId) : $util.Long.fromBits(message.roomId.low >>> 0, message.roomId.high >>> 0, false).toBigInt();
                else if (typeof message.roomId === "number")
                    object.roomId = options.longs === String ? String(message.roomId) : message.roomId;
                else
                    object.roomId = options.longs === String ? $util.Long.prototype.toString.call(message.roomId) : options.longs === Number ? new $util.LongBits(message.roomId.low >>> 0, message.roomId.high >>> 0).toNumber() : message.roomId;
            return object;
        };

        /**
         * Converts this PlayerLoginFinishPush to JSON.
         * @function toJSON
         * @memberof proto.PlayerLoginFinishPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PlayerLoginFinishPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PlayerLoginFinishPush
         * @function getTypeUrl
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PlayerLoginFinishPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.PlayerLoginFinishPush";
        };

        return PlayerLoginFinishPush;
    })();

    proto.PlayerDayChangedPush = (function() {

        /**
         * Properties of a PlayerDayChangedPush.
         * @memberof proto
         * @interface IPlayerDayChangedPush
         * @property {number|Long|null} [serverTime] PlayerDayChangedPush serverTime
         * @property {proto.IPlayerBrief|null} [player] PlayerDayChangedPush player
         */

        /**
         * Constructs a new PlayerDayChangedPush.
         * @memberof proto
         * @classdesc Represents a PlayerDayChangedPush.
         * @implements IPlayerDayChangedPush
         * @constructor
         * @param {proto.IPlayerDayChangedPush=} [properties] Properties to set
         */
        function PlayerDayChangedPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayerDayChangedPush serverTime.
         * @member {number|Long} serverTime
         * @memberof proto.PlayerDayChangedPush
         * @instance
         */
        PlayerDayChangedPush.prototype.serverTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PlayerDayChangedPush player.
         * @member {proto.IPlayerBrief|null|undefined} player
         * @memberof proto.PlayerDayChangedPush
         * @instance
         */
        PlayerDayChangedPush.prototype.player = null;

        /**
         * Creates a new PlayerDayChangedPush instance using the specified properties.
         * @function create
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {proto.IPlayerDayChangedPush=} [properties] Properties to set
         * @returns {proto.PlayerDayChangedPush} PlayerDayChangedPush instance
         */
        PlayerDayChangedPush.create = function create(properties) {
            return new PlayerDayChangedPush(properties);
        };

        /**
         * Encodes the specified PlayerDayChangedPush message. Does not implicitly {@link proto.PlayerDayChangedPush.verify|verify} messages.
         * @function encode
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {proto.IPlayerDayChangedPush} message PlayerDayChangedPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerDayChangedPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.serverTime);
            if (message.player != null && Object.hasOwnProperty.call(message, "player"))
                $root.proto.PlayerBrief.encode(message.player, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified PlayerDayChangedPush message, length delimited. Does not implicitly {@link proto.PlayerDayChangedPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {proto.IPlayerDayChangedPush} message PlayerDayChangedPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerDayChangedPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a PlayerDayChangedPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.PlayerDayChangedPush} PlayerDayChangedPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerDayChangedPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.PlayerDayChangedPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.serverTime = reader.int64();
                        break;
                    }
                case 2: {
                        message.player = $root.proto.PlayerBrief.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a PlayerDayChangedPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.PlayerDayChangedPush} PlayerDayChangedPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerDayChangedPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlayerDayChangedPush message.
         * @function verify
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlayerDayChangedPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                if (!$util.isInteger(message.serverTime) && !(message.serverTime && $util.isInteger(message.serverTime.low) && $util.isInteger(message.serverTime.high)))
                    return "serverTime: integer|Long expected";
            if (message.player != null && Object.hasOwnProperty.call(message, "player")) {
                let error = $root.proto.PlayerBrief.verify(message.player, long + 1);
                if (error)
                    return "player." + error;
            }
            return null;
        };

        /**
         * Creates a PlayerDayChangedPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.PlayerDayChangedPush} PlayerDayChangedPush
         */
        PlayerDayChangedPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.PlayerDayChangedPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.PlayerDayChangedPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.PlayerDayChangedPush();
            if (object.serverTime != null)
                if ($util.Long)
                    message.serverTime = $util.Long.fromValue(object.serverTime, false);
                else if (typeof object.serverTime === "string")
                    message.serverTime = parseInt(object.serverTime, 10);
                else if (typeof object.serverTime === "number")
                    message.serverTime = object.serverTime;
                else if (typeof object.serverTime === "object")
                    message.serverTime = new $util.LongBits(object.serverTime.low >>> 0, object.serverTime.high >>> 0).toNumber();
            if (object.player != null) {
                if (!$util.isObject(object.player))
                    throw TypeError(".proto.PlayerDayChangedPush.player: object expected");
                message.player = $root.proto.PlayerBrief.fromObject(object.player, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a PlayerDayChangedPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {proto.PlayerDayChangedPush} message PlayerDayChangedPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PlayerDayChangedPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.serverTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.serverTime = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.player = null;
            }
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.serverTime = typeof message.serverTime === "number" ? BigInt(message.serverTime) : $util.Long.fromBits(message.serverTime.low >>> 0, message.serverTime.high >>> 0, false).toBigInt();
                else if (typeof message.serverTime === "number")
                    object.serverTime = options.longs === String ? String(message.serverTime) : message.serverTime;
                else
                    object.serverTime = options.longs === String ? $util.Long.prototype.toString.call(message.serverTime) : options.longs === Number ? new $util.LongBits(message.serverTime.low >>> 0, message.serverTime.high >>> 0).toNumber() : message.serverTime;
            if (message.player != null && Object.hasOwnProperty.call(message, "player"))
                object.player = $root.proto.PlayerBrief.toObject(message.player, options, q + 1);
            return object;
        };

        /**
         * Converts this PlayerDayChangedPush to JSON.
         * @function toJSON
         * @memberof proto.PlayerDayChangedPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PlayerDayChangedPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PlayerDayChangedPush
         * @function getTypeUrl
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PlayerDayChangedPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.PlayerDayChangedPush";
        };

        return PlayerDayChangedPush;
    })();

    proto.PlayerInfoPush = (function() {

        /**
         * Properties of a PlayerInfoPush.
         * @memberof proto
         * @interface IPlayerInfoPush
         * @property {proto.IPlayerBrief|null} [player] PlayerInfoPush player
         */

        /**
         * Constructs a new PlayerInfoPush.
         * @memberof proto
         * @classdesc Represents a PlayerInfoPush.
         * @implements IPlayerInfoPush
         * @constructor
         * @param {proto.IPlayerInfoPush=} [properties] Properties to set
         */
        function PlayerInfoPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayerInfoPush player.
         * @member {proto.IPlayerBrief|null|undefined} player
         * @memberof proto.PlayerInfoPush
         * @instance
         */
        PlayerInfoPush.prototype.player = null;

        /**
         * Creates a new PlayerInfoPush instance using the specified properties.
         * @function create
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {proto.IPlayerInfoPush=} [properties] Properties to set
         * @returns {proto.PlayerInfoPush} PlayerInfoPush instance
         */
        PlayerInfoPush.create = function create(properties) {
            return new PlayerInfoPush(properties);
        };

        /**
         * Encodes the specified PlayerInfoPush message. Does not implicitly {@link proto.PlayerInfoPush.verify|verify} messages.
         * @function encode
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {proto.IPlayerInfoPush} message PlayerInfoPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerInfoPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.player != null && Object.hasOwnProperty.call(message, "player"))
                $root.proto.PlayerBrief.encode(message.player, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified PlayerInfoPush message, length delimited. Does not implicitly {@link proto.PlayerInfoPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {proto.IPlayerInfoPush} message PlayerInfoPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerInfoPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a PlayerInfoPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.PlayerInfoPush} PlayerInfoPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerInfoPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.PlayerInfoPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.player = $root.proto.PlayerBrief.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a PlayerInfoPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.PlayerInfoPush} PlayerInfoPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerInfoPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlayerInfoPush message.
         * @function verify
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlayerInfoPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.player != null && Object.hasOwnProperty.call(message, "player")) {
                let error = $root.proto.PlayerBrief.verify(message.player, long + 1);
                if (error)
                    return "player." + error;
            }
            return null;
        };

        /**
         * Creates a PlayerInfoPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.PlayerInfoPush} PlayerInfoPush
         */
        PlayerInfoPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.PlayerInfoPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.PlayerInfoPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.PlayerInfoPush();
            if (object.player != null) {
                if (!$util.isObject(object.player))
                    throw TypeError(".proto.PlayerInfoPush.player: object expected");
                message.player = $root.proto.PlayerBrief.fromObject(object.player, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a PlayerInfoPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {proto.PlayerInfoPush} message PlayerInfoPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PlayerInfoPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.player = null;
            if (message.player != null && Object.hasOwnProperty.call(message, "player"))
                object.player = $root.proto.PlayerBrief.toObject(message.player, options, q + 1);
            return object;
        };

        /**
         * Converts this PlayerInfoPush to JSON.
         * @function toJSON
         * @memberof proto.PlayerInfoPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PlayerInfoPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PlayerInfoPush
         * @function getTypeUrl
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PlayerInfoPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.PlayerInfoPush";
        };

        return PlayerInfoPush;
    })();

    /**
     * LogoutReason enum.
     * @name proto.LogoutReason
     * @enum {number}
     * @property {number} LogoutNormal=0 LogoutNormal value
     * @property {number} LogoutOtherLogin=1 LogoutOtherLogin value
     * @property {number} LogoutServerShutdown=2 LogoutServerShutdown value
     * @property {number} LogoutTimeout=3 LogoutTimeout value
     */
    proto.LogoutReason = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "LogoutNormal"] = 0;
        values[valuesById[1] = "LogoutOtherLogin"] = 1;
        values[valuesById[2] = "LogoutServerShutdown"] = 2;
        values[valuesById[3] = "LogoutTimeout"] = 3;
        return values;
    })();

    proto.RankListReq = (function() {

        /**
         * Properties of a RankListReq.
         * @memberof proto
         * @interface IRankListReq
         * @property {number|null} [topN] RankListReq topN
         * @property {proto.RankType|null} [rankType] RankListReq rankType
         */

        /**
         * Constructs a new RankListReq.
         * @memberof proto
         * @classdesc Represents a RankListReq.
         * @implements IRankListReq
         * @constructor
         * @param {proto.IRankListReq=} [properties] Properties to set
         */
        function RankListReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RankListReq topN.
         * @member {number} topN
         * @memberof proto.RankListReq
         * @instance
         */
        RankListReq.prototype.topN = 0;

        /**
         * RankListReq rankType.
         * @member {proto.RankType} rankType
         * @memberof proto.RankListReq
         * @instance
         */
        RankListReq.prototype.rankType = 0;

        /**
         * Creates a new RankListReq instance using the specified properties.
         * @function create
         * @memberof proto.RankListReq
         * @static
         * @param {proto.IRankListReq=} [properties] Properties to set
         * @returns {proto.RankListReq} RankListReq instance
         */
        RankListReq.create = function create(properties) {
            return new RankListReq(properties);
        };

        /**
         * Encodes the specified RankListReq message. Does not implicitly {@link proto.RankListReq.verify|verify} messages.
         * @function encode
         * @memberof proto.RankListReq
         * @static
         * @param {proto.IRankListReq} message RankListReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RankListReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.topN != null && Object.hasOwnProperty.call(message, "topN"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.topN);
            if (message.rankType != null && Object.hasOwnProperty.call(message, "rankType"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.rankType);
            return writer;
        };

        /**
         * Encodes the specified RankListReq message, length delimited. Does not implicitly {@link proto.RankListReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.RankListReq
         * @static
         * @param {proto.IRankListReq} message RankListReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RankListReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a RankListReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.RankListReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.RankListReq} RankListReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RankListReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.RankListReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.topN = reader.int32();
                        break;
                    }
                case 2: {
                        message.rankType = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a RankListReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.RankListReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.RankListReq} RankListReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RankListReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RankListReq message.
         * @function verify
         * @memberof proto.RankListReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RankListReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.topN != null && Object.hasOwnProperty.call(message, "topN"))
                if (!$util.isInteger(message.topN))
                    return "topN: integer expected";
            if (message.rankType != null && Object.hasOwnProperty.call(message, "rankType"))
                switch (message.rankType) {
                default:
                    return "rankType: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            return null;
        };

        /**
         * Creates a RankListReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.RankListReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.RankListReq} RankListReq
         */
        RankListReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.RankListReq)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.RankListReq: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.RankListReq();
            if (object.topN != null)
                message.topN = object.topN | 0;
            switch (object.rankType) {
            default:
                if (typeof object.rankType === "number") {
                    message.rankType = object.rankType;
                    break;
                }
                break;
            case "RankUnknown":
            case 0:
                message.rankType = 0;
                break;
            case "RankScore":
            case 1:
                message.rankType = 1;
                break;
            case "RankBeans":
            case 2:
                message.rankType = 2;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a RankListReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.RankListReq
         * @static
         * @param {proto.RankListReq} message RankListReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        RankListReq.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.topN = 0;
                object.rankType = options.enums === String ? "RankUnknown" : 0;
            }
            if (message.topN != null && Object.hasOwnProperty.call(message, "topN"))
                object.topN = message.topN;
            if (message.rankType != null && Object.hasOwnProperty.call(message, "rankType"))
                object.rankType = options.enums === String ? $root.proto.RankType[message.rankType] === undefined ? message.rankType : $root.proto.RankType[message.rankType] : message.rankType;
            return object;
        };

        /**
         * Converts this RankListReq to JSON.
         * @function toJSON
         * @memberof proto.RankListReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        RankListReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for RankListReq
         * @function getTypeUrl
         * @memberof proto.RankListReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RankListReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.RankListReq";
        };

        return RankListReq;
    })();

    proto.RankListResp = (function() {

        /**
         * Properties of a RankListResp.
         * @memberof proto
         * @interface IRankListResp
         * @property {proto.ErrorCode|null} [code] RankListResp code
         * @property {proto.RankType|null} [rankType] RankListResp rankType
         * @property {Array.<proto.IRankEntry>|null} [entries] RankListResp entries
         * @property {number|null} [myRank] RankListResp myRank
         * @property {number|Long|null} [myScore] RankListResp myScore
         */

        /**
         * Constructs a new RankListResp.
         * @memberof proto
         * @classdesc Represents a RankListResp.
         * @implements IRankListResp
         * @constructor
         * @param {proto.IRankListResp=} [properties] Properties to set
         */
        function RankListResp(properties) {
            this.entries = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RankListResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.RankListResp
         * @instance
         */
        RankListResp.prototype.code = 0;

        /**
         * RankListResp rankType.
         * @member {proto.RankType} rankType
         * @memberof proto.RankListResp
         * @instance
         */
        RankListResp.prototype.rankType = 0;

        /**
         * RankListResp entries.
         * @member {Array.<proto.IRankEntry>} entries
         * @memberof proto.RankListResp
         * @instance
         */
        RankListResp.prototype.entries = $util.emptyArray;

        /**
         * RankListResp myRank.
         * @member {number} myRank
         * @memberof proto.RankListResp
         * @instance
         */
        RankListResp.prototype.myRank = 0;

        /**
         * RankListResp myScore.
         * @member {number|Long} myScore
         * @memberof proto.RankListResp
         * @instance
         */
        RankListResp.prototype.myScore = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new RankListResp instance using the specified properties.
         * @function create
         * @memberof proto.RankListResp
         * @static
         * @param {proto.IRankListResp=} [properties] Properties to set
         * @returns {proto.RankListResp} RankListResp instance
         */
        RankListResp.create = function create(properties) {
            return new RankListResp(properties);
        };

        /**
         * Encodes the specified RankListResp message. Does not implicitly {@link proto.RankListResp.verify|verify} messages.
         * @function encode
         * @memberof proto.RankListResp
         * @static
         * @param {proto.IRankListResp} message RankListResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RankListResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.rankType != null && Object.hasOwnProperty.call(message, "rankType"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.rankType);
            if (message.entries != null && message.entries.length)
                for (let i = 0; i < message.entries.length; ++i)
                    $root.proto.RankEntry.encode(message.entries[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
            if (message.myRank != null && Object.hasOwnProperty.call(message, "myRank"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.myRank);
            if (message.myScore != null && Object.hasOwnProperty.call(message, "myScore"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.myScore);
            return writer;
        };

        /**
         * Encodes the specified RankListResp message, length delimited. Does not implicitly {@link proto.RankListResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.RankListResp
         * @static
         * @param {proto.IRankListResp} message RankListResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RankListResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a RankListResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.RankListResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.RankListResp} RankListResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RankListResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.RankListResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.rankType = reader.int32();
                        break;
                    }
                case 3: {
                        if (!(message.entries && message.entries.length))
                            message.entries = [];
                        message.entries.push($root.proto.RankEntry.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 4: {
                        message.myRank = reader.int32();
                        break;
                    }
                case 5: {
                        message.myScore = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a RankListResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.RankListResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.RankListResp} RankListResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RankListResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RankListResp message.
         * @function verify
         * @memberof proto.RankListResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RankListResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 100:
                case 101:
                case 102:
                case 200:
                case 201:
                case 202:
                case 203:
                case 300:
                case 301:
                case 302:
                case 303:
                case 304:
                case 305:
                case 306:
                case 400:
                case 401:
                case 403:
                case 800:
                case 801:
                case 900:
                    break;
                }
            if (message.rankType != null && Object.hasOwnProperty.call(message, "rankType"))
                switch (message.rankType) {
                default:
                    return "rankType: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.entries != null && Object.hasOwnProperty.call(message, "entries")) {
                if (!Array.isArray(message.entries))
                    return "entries: array expected";
                for (let i = 0; i < message.entries.length; ++i) {
                    let error = $root.proto.RankEntry.verify(message.entries[i], long + 1);
                    if (error)
                        return "entries." + error;
                }
            }
            if (message.myRank != null && Object.hasOwnProperty.call(message, "myRank"))
                if (!$util.isInteger(message.myRank))
                    return "myRank: integer expected";
            if (message.myScore != null && Object.hasOwnProperty.call(message, "myScore"))
                if (!$util.isInteger(message.myScore) && !(message.myScore && $util.isInteger(message.myScore.low) && $util.isInteger(message.myScore.high)))
                    return "myScore: integer|Long expected";
            return null;
        };

        /**
         * Creates a RankListResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.RankListResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.RankListResp} RankListResp
         */
        RankListResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.RankListResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.RankListResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.RankListResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrUnknown":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServerBusy":
            case 4:
                message.code = 4;
                break;
            case "LoginAlreadyLogin":
            case 100:
                message.code = 100;
                break;
            case "LoginInvalidAccount":
            case 101:
                message.code = 101;
                break;
            case "LoginSectorNotFound":
            case 102:
                message.code = 102;
                break;
            case "BeanNotEnough":
            case 200:
                message.code = 200;
                break;
            case "MatchAlreadyInQueue":
            case 201:
                message.code = 201;
                break;
            case "MatchNotInQueue":
            case 202:
                message.code = 202;
                break;
            case "MatchAlreadyInRoom":
            case 203:
                message.code = 203;
                break;
            case "GomokuRoomNotFound":
            case 300:
                message.code = 300;
                break;
            case "GomokuNotYourTurn":
            case 301:
                message.code = 301;
                break;
            case "GomokuCellOccupied":
            case 302:
                message.code = 302;
                break;
            case "GomokuOutOfBounds":
            case 303:
                message.code = 303;
                break;
            case "GomokuAlreadyFinished":
            case 304:
                message.code = 304;
                break;
            case "GomokuDrawAlreadyPending":
            case 305:
                message.code = 305;
                break;
            case "GomokuDrawNoPending":
            case 306:
                message.code = 306;
                break;
            case "ChatEmptyContent":
            case 400:
                message.code = 400;
                break;
            case "ChatTooLong":
            case 401:
                message.code = 401;
                break;
            case "ChatNotInRoom":
            case 403:
                message.code = 403;
                break;
            case "ShopDailyLimit":
            case 800:
                message.code = 800;
                break;
            case "ShopOfferChanged":
            case 801:
                message.code = 801;
                break;
            case "GomokuReplayUnavailable":
            case 900:
                message.code = 900;
                break;
            }
            switch (object.rankType) {
            default:
                if (typeof object.rankType === "number") {
                    message.rankType = object.rankType;
                    break;
                }
                break;
            case "RankUnknown":
            case 0:
                message.rankType = 0;
                break;
            case "RankScore":
            case 1:
                message.rankType = 1;
                break;
            case "RankBeans":
            case 2:
                message.rankType = 2;
                break;
            }
            if (object.entries) {
                if (!Array.isArray(object.entries))
                    throw TypeError(".proto.RankListResp.entries: array expected");
                message.entries = [];
                for (let i = 0; i < object.entries.length; ++i) {
                    if (!$util.isObject(object.entries[i]))
                        throw TypeError(".proto.RankListResp.entries: object expected");
                    message.entries[i] = $root.proto.RankEntry.fromObject(object.entries[i], long + 1);
                }
            }
            if (object.myRank != null)
                message.myRank = object.myRank | 0;
            if (object.myScore != null)
                if ($util.Long)
                    message.myScore = $util.Long.fromValue(object.myScore, false);
                else if (typeof object.myScore === "string")
                    message.myScore = parseInt(object.myScore, 10);
                else if (typeof object.myScore === "number")
                    message.myScore = object.myScore;
                else if (typeof object.myScore === "object")
                    message.myScore = new $util.LongBits(object.myScore.low >>> 0, object.myScore.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a RankListResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.RankListResp
         * @static
         * @param {proto.RankListResp} message RankListResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        RankListResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.entries = [];
            if (options.defaults) {
                object.code = options.enums === String ? "ErrOk" : 0;
                object.rankType = options.enums === String ? "RankUnknown" : 0;
                object.myRank = 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.myScore = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.myScore = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            if (message.rankType != null && Object.hasOwnProperty.call(message, "rankType"))
                object.rankType = options.enums === String ? $root.proto.RankType[message.rankType] === undefined ? message.rankType : $root.proto.RankType[message.rankType] : message.rankType;
            if (message.entries && message.entries.length) {
                object.entries = [];
                for (let j = 0; j < message.entries.length; ++j)
                    object.entries[j] = $root.proto.RankEntry.toObject(message.entries[j], options, q + 1);
            }
            if (message.myRank != null && Object.hasOwnProperty.call(message, "myRank"))
                object.myRank = message.myRank;
            if (message.myScore != null && Object.hasOwnProperty.call(message, "myScore"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.myScore = typeof message.myScore === "number" ? BigInt(message.myScore) : $util.Long.fromBits(message.myScore.low >>> 0, message.myScore.high >>> 0, false).toBigInt();
                else if (typeof message.myScore === "number")
                    object.myScore = options.longs === String ? String(message.myScore) : message.myScore;
                else
                    object.myScore = options.longs === String ? $util.Long.prototype.toString.call(message.myScore) : options.longs === Number ? new $util.LongBits(message.myScore.low >>> 0, message.myScore.high >>> 0).toNumber() : message.myScore;
            return object;
        };

        /**
         * Converts this RankListResp to JSON.
         * @function toJSON
         * @memberof proto.RankListResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        RankListResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for RankListResp
         * @function getTypeUrl
         * @memberof proto.RankListResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RankListResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.RankListResp";
        };

        return RankListResp;
    })();

    /**
     * RankType enum.
     * @name proto.RankType
     * @enum {number}
     * @property {number} RankUnknown=0 RankUnknown value
     * @property {number} RankScore=1 RankScore value
     * @property {number} RankBeans=2 RankBeans value
     */
    proto.RankType = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "RankUnknown"] = 0;
        values[valuesById[1] = "RankScore"] = 1;
        values[valuesById[2] = "RankBeans"] = 2;
        return values;
    })();

    proto.RankEntry = (function() {

        /**
         * Properties of a RankEntry.
         * @memberof proto
         * @interface IRankEntry
         * @property {number|null} [rank] RankEntry rank
         * @property {number|Long|null} [playerId] RankEntry playerId
         * @property {string|null} [nickname] RankEntry nickname
         * @property {number|Long|null} [score] RankEntry score
         */

        /**
         * Constructs a new RankEntry.
         * @memberof proto
         * @classdesc Represents a RankEntry.
         * @implements IRankEntry
         * @constructor
         * @param {proto.IRankEntry=} [properties] Properties to set
         */
        function RankEntry(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RankEntry rank.
         * @member {number} rank
         * @memberof proto.RankEntry
         * @instance
         */
        RankEntry.prototype.rank = 0;

        /**
         * RankEntry playerId.
         * @member {number|Long} playerId
         * @memberof proto.RankEntry
         * @instance
         */
        RankEntry.prototype.playerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * RankEntry nickname.
         * @member {string} nickname
         * @memberof proto.RankEntry
         * @instance
         */
        RankEntry.prototype.nickname = "";

        /**
         * RankEntry score.
         * @member {number|Long} score
         * @memberof proto.RankEntry
         * @instance
         */
        RankEntry.prototype.score = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new RankEntry instance using the specified properties.
         * @function create
         * @memberof proto.RankEntry
         * @static
         * @param {proto.IRankEntry=} [properties] Properties to set
         * @returns {proto.RankEntry} RankEntry instance
         */
        RankEntry.create = function create(properties) {
            return new RankEntry(properties);
        };

        /**
         * Encodes the specified RankEntry message. Does not implicitly {@link proto.RankEntry.verify|verify} messages.
         * @function encode
         * @memberof proto.RankEntry
         * @static
         * @param {proto.IRankEntry} message RankEntry message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RankEntry.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.rank != null && Object.hasOwnProperty.call(message, "rank"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.rank);
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.playerId);
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.nickname);
            if (message.score != null && Object.hasOwnProperty.call(message, "score"))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.score);
            return writer;
        };

        /**
         * Encodes the specified RankEntry message, length delimited. Does not implicitly {@link proto.RankEntry.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.RankEntry
         * @static
         * @param {proto.IRankEntry} message RankEntry message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RankEntry.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a RankEntry message from the specified reader or buffer.
         * @function decode
         * @memberof proto.RankEntry
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.RankEntry} RankEntry
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RankEntry.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.RankEntry();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.rank = reader.int32();
                        break;
                    }
                case 2: {
                        message.playerId = reader.int64();
                        break;
                    }
                case 3: {
                        message.nickname = reader.string();
                        break;
                    }
                case 4: {
                        message.score = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a RankEntry message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.RankEntry
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.RankEntry} RankEntry
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RankEntry.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RankEntry message.
         * @function verify
         * @memberof proto.RankEntry
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RankEntry.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.rank != null && Object.hasOwnProperty.call(message, "rank"))
                if (!$util.isInteger(message.rank))
                    return "rank: integer expected";
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (!$util.isInteger(message.playerId) && !(message.playerId && $util.isInteger(message.playerId.low) && $util.isInteger(message.playerId.high)))
                    return "playerId: integer|Long expected";
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                if (!$util.isString(message.nickname))
                    return "nickname: string expected";
            if (message.score != null && Object.hasOwnProperty.call(message, "score"))
                if (!$util.isInteger(message.score) && !(message.score && $util.isInteger(message.score.low) && $util.isInteger(message.score.high)))
                    return "score: integer|Long expected";
            return null;
        };

        /**
         * Creates a RankEntry message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.RankEntry
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.RankEntry} RankEntry
         */
        RankEntry.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.RankEntry)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.RankEntry: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.RankEntry();
            if (object.rank != null)
                message.rank = object.rank | 0;
            if (object.playerId != null)
                if ($util.Long)
                    message.playerId = $util.Long.fromValue(object.playerId, false);
                else if (typeof object.playerId === "string")
                    message.playerId = parseInt(object.playerId, 10);
                else if (typeof object.playerId === "number")
                    message.playerId = object.playerId;
                else if (typeof object.playerId === "object")
                    message.playerId = new $util.LongBits(object.playerId.low >>> 0, object.playerId.high >>> 0).toNumber();
            if (object.nickname != null)
                message.nickname = String(object.nickname);
            if (object.score != null)
                if ($util.Long)
                    message.score = $util.Long.fromValue(object.score, false);
                else if (typeof object.score === "string")
                    message.score = parseInt(object.score, 10);
                else if (typeof object.score === "number")
                    message.score = object.score;
                else if (typeof object.score === "object")
                    message.score = new $util.LongBits(object.score.low >>> 0, object.score.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a RankEntry message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.RankEntry
         * @static
         * @param {proto.RankEntry} message RankEntry
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        RankEntry.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.rank = 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.playerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.playerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.nickname = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.score = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.score = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.rank != null && Object.hasOwnProperty.call(message, "rank"))
                object.rank = message.rank;
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.playerId = typeof message.playerId === "number" ? BigInt(message.playerId) : $util.Long.fromBits(message.playerId.low >>> 0, message.playerId.high >>> 0, false).toBigInt();
                else if (typeof message.playerId === "number")
                    object.playerId = options.longs === String ? String(message.playerId) : message.playerId;
                else
                    object.playerId = options.longs === String ? $util.Long.prototype.toString.call(message.playerId) : options.longs === Number ? new $util.LongBits(message.playerId.low >>> 0, message.playerId.high >>> 0).toNumber() : message.playerId;
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                object.nickname = message.nickname;
            if (message.score != null && Object.hasOwnProperty.call(message, "score"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.score = typeof message.score === "number" ? BigInt(message.score) : $util.Long.fromBits(message.score.low >>> 0, message.score.high >>> 0, false).toBigInt();
                else if (typeof message.score === "number")
                    object.score = options.longs === String ? String(message.score) : message.score;
                else
                    object.score = options.longs === String ? $util.Long.prototype.toString.call(message.score) : options.longs === Number ? new $util.LongBits(message.score.low >>> 0, message.score.high >>> 0).toNumber() : message.score;
            return object;
        };

        /**
         * Converts this RankEntry to JSON.
         * @function toJSON
         * @memberof proto.RankEntry
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        RankEntry.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for RankEntry
         * @function getTypeUrl
         * @memberof proto.RankEntry
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RankEntry.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.RankEntry";
        };

        return RankEntry;
    })();

    proto.ShopListReq = (function() {

        /**
         * Properties of a ShopListReq.
         * @memberof proto
         * @interface IShopListReq
         */

        /**
         * Constructs a new ShopListReq.
         * @memberof proto
         * @classdesc Represents a ShopListReq.
         * @implements IShopListReq
         * @constructor
         * @param {proto.IShopListReq=} [properties] Properties to set
         */
        function ShopListReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new ShopListReq instance using the specified properties.
         * @function create
         * @memberof proto.ShopListReq
         * @static
         * @param {proto.IShopListReq=} [properties] Properties to set
         * @returns {proto.ShopListReq} ShopListReq instance
         */
        ShopListReq.create = function create(properties) {
            return new ShopListReq(properties);
        };

        /**
         * Encodes the specified ShopListReq message. Does not implicitly {@link proto.ShopListReq.verify|verify} messages.
         * @function encode
         * @memberof proto.ShopListReq
         * @static
         * @param {proto.IShopListReq} message ShopListReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ShopListReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            return writer;
        };

        /**
         * Encodes the specified ShopListReq message, length delimited. Does not implicitly {@link proto.ShopListReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ShopListReq
         * @static
         * @param {proto.IShopListReq} message ShopListReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ShopListReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ShopListReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ShopListReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ShopListReq} ShopListReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ShopListReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ShopListReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ShopListReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ShopListReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ShopListReq} ShopListReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ShopListReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ShopListReq message.
         * @function verify
         * @memberof proto.ShopListReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ShopListReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            return null;
        };

        /**
         * Creates a ShopListReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ShopListReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ShopListReq} ShopListReq
         */
        ShopListReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ShopListReq)
                return object;
            return new $root.proto.ShopListReq();
        };

        /**
         * Creates a plain object from a ShopListReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ShopListReq
         * @static
         * @param {proto.ShopListReq} message ShopListReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ShopListReq.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this ShopListReq to JSON.
         * @function toJSON
         * @memberof proto.ShopListReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ShopListReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ShopListReq
         * @function getTypeUrl
         * @memberof proto.ShopListReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ShopListReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ShopListReq";
        };

        return ShopListReq;
    })();

    proto.ShopListResp = (function() {

        /**
         * Properties of a ShopListResp.
         * @memberof proto
         * @interface IShopListResp
         * @property {proto.ErrorCode|null} [code] ShopListResp code
         * @property {proto.IShopShelf|null} [shelf] ShopListResp shelf
         */

        /**
         * Constructs a new ShopListResp.
         * @memberof proto
         * @classdesc Represents a ShopListResp.
         * @implements IShopListResp
         * @constructor
         * @param {proto.IShopListResp=} [properties] Properties to set
         */
        function ShopListResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ShopListResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.ShopListResp
         * @instance
         */
        ShopListResp.prototype.code = 0;

        /**
         * ShopListResp shelf.
         * @member {proto.IShopShelf|null|undefined} shelf
         * @memberof proto.ShopListResp
         * @instance
         */
        ShopListResp.prototype.shelf = null;

        /**
         * Creates a new ShopListResp instance using the specified properties.
         * @function create
         * @memberof proto.ShopListResp
         * @static
         * @param {proto.IShopListResp=} [properties] Properties to set
         * @returns {proto.ShopListResp} ShopListResp instance
         */
        ShopListResp.create = function create(properties) {
            return new ShopListResp(properties);
        };

        /**
         * Encodes the specified ShopListResp message. Does not implicitly {@link proto.ShopListResp.verify|verify} messages.
         * @function encode
         * @memberof proto.ShopListResp
         * @static
         * @param {proto.IShopListResp} message ShopListResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ShopListResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.shelf != null && Object.hasOwnProperty.call(message, "shelf"))
                $root.proto.ShopShelf.encode(message.shelf, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ShopListResp message, length delimited. Does not implicitly {@link proto.ShopListResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ShopListResp
         * @static
         * @param {proto.IShopListResp} message ShopListResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ShopListResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ShopListResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ShopListResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ShopListResp} ShopListResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ShopListResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ShopListResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.shelf = $root.proto.ShopShelf.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ShopListResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ShopListResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ShopListResp} ShopListResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ShopListResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ShopListResp message.
         * @function verify
         * @memberof proto.ShopListResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ShopListResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 100:
                case 101:
                case 102:
                case 200:
                case 201:
                case 202:
                case 203:
                case 300:
                case 301:
                case 302:
                case 303:
                case 304:
                case 305:
                case 306:
                case 400:
                case 401:
                case 403:
                case 800:
                case 801:
                case 900:
                    break;
                }
            if (message.shelf != null && Object.hasOwnProperty.call(message, "shelf")) {
                let error = $root.proto.ShopShelf.verify(message.shelf, long + 1);
                if (error)
                    return "shelf." + error;
            }
            return null;
        };

        /**
         * Creates a ShopListResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ShopListResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ShopListResp} ShopListResp
         */
        ShopListResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ShopListResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ShopListResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ShopListResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrUnknown":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServerBusy":
            case 4:
                message.code = 4;
                break;
            case "LoginAlreadyLogin":
            case 100:
                message.code = 100;
                break;
            case "LoginInvalidAccount":
            case 101:
                message.code = 101;
                break;
            case "LoginSectorNotFound":
            case 102:
                message.code = 102;
                break;
            case "BeanNotEnough":
            case 200:
                message.code = 200;
                break;
            case "MatchAlreadyInQueue":
            case 201:
                message.code = 201;
                break;
            case "MatchNotInQueue":
            case 202:
                message.code = 202;
                break;
            case "MatchAlreadyInRoom":
            case 203:
                message.code = 203;
                break;
            case "GomokuRoomNotFound":
            case 300:
                message.code = 300;
                break;
            case "GomokuNotYourTurn":
            case 301:
                message.code = 301;
                break;
            case "GomokuCellOccupied":
            case 302:
                message.code = 302;
                break;
            case "GomokuOutOfBounds":
            case 303:
                message.code = 303;
                break;
            case "GomokuAlreadyFinished":
            case 304:
                message.code = 304;
                break;
            case "GomokuDrawAlreadyPending":
            case 305:
                message.code = 305;
                break;
            case "GomokuDrawNoPending":
            case 306:
                message.code = 306;
                break;
            case "ChatEmptyContent":
            case 400:
                message.code = 400;
                break;
            case "ChatTooLong":
            case 401:
                message.code = 401;
                break;
            case "ChatNotInRoom":
            case 403:
                message.code = 403;
                break;
            case "ShopDailyLimit":
            case 800:
                message.code = 800;
                break;
            case "ShopOfferChanged":
            case 801:
                message.code = 801;
                break;
            case "GomokuReplayUnavailable":
            case 900:
                message.code = 900;
                break;
            }
            if (object.shelf != null) {
                if (!$util.isObject(object.shelf))
                    throw TypeError(".proto.ShopListResp.shelf: object expected");
                message.shelf = $root.proto.ShopShelf.fromObject(object.shelf, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a ShopListResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ShopListResp
         * @static
         * @param {proto.ShopListResp} message ShopListResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ShopListResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.code = options.enums === String ? "ErrOk" : 0;
                object.shelf = null;
            }
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            if (message.shelf != null && Object.hasOwnProperty.call(message, "shelf"))
                object.shelf = $root.proto.ShopShelf.toObject(message.shelf, options, q + 1);
            return object;
        };

        /**
         * Converts this ShopListResp to JSON.
         * @function toJSON
         * @memberof proto.ShopListResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ShopListResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ShopListResp
         * @function getTypeUrl
         * @memberof proto.ShopListResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ShopListResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ShopListResp";
        };

        return ShopListResp;
    })();

    proto.ShopBuyReq = (function() {

        /**
         * Properties of a ShopBuyReq.
         * @memberof proto
         * @interface IShopBuyReq
         * @property {number|null} [shopId] ShopBuyReq shopId
         * @property {string|null} [day] ShopBuyReq day
         * @property {number|null} [purchased] ShopBuyReq purchased
         * @property {number|null} [priceFen] ShopBuyReq priceFen
         * @property {number|Long|null} [beans] ShopBuyReq beans
         */

        /**
         * Constructs a new ShopBuyReq.
         * @memberof proto
         * @classdesc Represents a ShopBuyReq.
         * @implements IShopBuyReq
         * @constructor
         * @param {proto.IShopBuyReq=} [properties] Properties to set
         */
        function ShopBuyReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ShopBuyReq shopId.
         * @member {number} shopId
         * @memberof proto.ShopBuyReq
         * @instance
         */
        ShopBuyReq.prototype.shopId = 0;

        /**
         * ShopBuyReq day.
         * @member {string} day
         * @memberof proto.ShopBuyReq
         * @instance
         */
        ShopBuyReq.prototype.day = "";

        /**
         * ShopBuyReq purchased.
         * @member {number} purchased
         * @memberof proto.ShopBuyReq
         * @instance
         */
        ShopBuyReq.prototype.purchased = 0;

        /**
         * ShopBuyReq priceFen.
         * @member {number} priceFen
         * @memberof proto.ShopBuyReq
         * @instance
         */
        ShopBuyReq.prototype.priceFen = 0;

        /**
         * ShopBuyReq beans.
         * @member {number|Long} beans
         * @memberof proto.ShopBuyReq
         * @instance
         */
        ShopBuyReq.prototype.beans = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new ShopBuyReq instance using the specified properties.
         * @function create
         * @memberof proto.ShopBuyReq
         * @static
         * @param {proto.IShopBuyReq=} [properties] Properties to set
         * @returns {proto.ShopBuyReq} ShopBuyReq instance
         */
        ShopBuyReq.create = function create(properties) {
            return new ShopBuyReq(properties);
        };

        /**
         * Encodes the specified ShopBuyReq message. Does not implicitly {@link proto.ShopBuyReq.verify|verify} messages.
         * @function encode
         * @memberof proto.ShopBuyReq
         * @static
         * @param {proto.IShopBuyReq} message ShopBuyReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ShopBuyReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.shopId != null && Object.hasOwnProperty.call(message, "shopId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.shopId);
            if (message.day != null && Object.hasOwnProperty.call(message, "day"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.day);
            if (message.purchased != null && Object.hasOwnProperty.call(message, "purchased"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.purchased);
            if (message.priceFen != null && Object.hasOwnProperty.call(message, "priceFen"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.priceFen);
            if (message.beans != null && Object.hasOwnProperty.call(message, "beans"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.beans);
            return writer;
        };

        /**
         * Encodes the specified ShopBuyReq message, length delimited. Does not implicitly {@link proto.ShopBuyReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ShopBuyReq
         * @static
         * @param {proto.IShopBuyReq} message ShopBuyReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ShopBuyReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ShopBuyReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ShopBuyReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ShopBuyReq} ShopBuyReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ShopBuyReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ShopBuyReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.shopId = reader.int32();
                        break;
                    }
                case 2: {
                        message.day = reader.string();
                        break;
                    }
                case 3: {
                        message.purchased = reader.int32();
                        break;
                    }
                case 4: {
                        message.priceFen = reader.int32();
                        break;
                    }
                case 5: {
                        message.beans = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ShopBuyReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ShopBuyReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ShopBuyReq} ShopBuyReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ShopBuyReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ShopBuyReq message.
         * @function verify
         * @memberof proto.ShopBuyReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ShopBuyReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.shopId != null && Object.hasOwnProperty.call(message, "shopId"))
                if (!$util.isInteger(message.shopId))
                    return "shopId: integer expected";
            if (message.day != null && Object.hasOwnProperty.call(message, "day"))
                if (!$util.isString(message.day))
                    return "day: string expected";
            if (message.purchased != null && Object.hasOwnProperty.call(message, "purchased"))
                if (!$util.isInteger(message.purchased))
                    return "purchased: integer expected";
            if (message.priceFen != null && Object.hasOwnProperty.call(message, "priceFen"))
                if (!$util.isInteger(message.priceFen))
                    return "priceFen: integer expected";
            if (message.beans != null && Object.hasOwnProperty.call(message, "beans"))
                if (!$util.isInteger(message.beans) && !(message.beans && $util.isInteger(message.beans.low) && $util.isInteger(message.beans.high)))
                    return "beans: integer|Long expected";
            return null;
        };

        /**
         * Creates a ShopBuyReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ShopBuyReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ShopBuyReq} ShopBuyReq
         */
        ShopBuyReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ShopBuyReq)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ShopBuyReq: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ShopBuyReq();
            if (object.shopId != null)
                message.shopId = object.shopId | 0;
            if (object.day != null)
                message.day = String(object.day);
            if (object.purchased != null)
                message.purchased = object.purchased | 0;
            if (object.priceFen != null)
                message.priceFen = object.priceFen | 0;
            if (object.beans != null)
                if ($util.Long)
                    message.beans = $util.Long.fromValue(object.beans, false);
                else if (typeof object.beans === "string")
                    message.beans = parseInt(object.beans, 10);
                else if (typeof object.beans === "number")
                    message.beans = object.beans;
                else if (typeof object.beans === "object")
                    message.beans = new $util.LongBits(object.beans.low >>> 0, object.beans.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a ShopBuyReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ShopBuyReq
         * @static
         * @param {proto.ShopBuyReq} message ShopBuyReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ShopBuyReq.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.shopId = 0;
                object.day = "";
                object.purchased = 0;
                object.priceFen = 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.beans = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.beans = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.shopId != null && Object.hasOwnProperty.call(message, "shopId"))
                object.shopId = message.shopId;
            if (message.day != null && Object.hasOwnProperty.call(message, "day"))
                object.day = message.day;
            if (message.purchased != null && Object.hasOwnProperty.call(message, "purchased"))
                object.purchased = message.purchased;
            if (message.priceFen != null && Object.hasOwnProperty.call(message, "priceFen"))
                object.priceFen = message.priceFen;
            if (message.beans != null && Object.hasOwnProperty.call(message, "beans"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.beans = typeof message.beans === "number" ? BigInt(message.beans) : $util.Long.fromBits(message.beans.low >>> 0, message.beans.high >>> 0, false).toBigInt();
                else if (typeof message.beans === "number")
                    object.beans = options.longs === String ? String(message.beans) : message.beans;
                else
                    object.beans = options.longs === String ? $util.Long.prototype.toString.call(message.beans) : options.longs === Number ? new $util.LongBits(message.beans.low >>> 0, message.beans.high >>> 0).toNumber() : message.beans;
            return object;
        };

        /**
         * Converts this ShopBuyReq to JSON.
         * @function toJSON
         * @memberof proto.ShopBuyReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ShopBuyReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ShopBuyReq
         * @function getTypeUrl
         * @memberof proto.ShopBuyReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ShopBuyReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ShopBuyReq";
        };

        return ShopBuyReq;
    })();

    proto.ShopBuyResp = (function() {

        /**
         * Properties of a ShopBuyResp.
         * @memberof proto
         * @interface IShopBuyResp
         * @property {proto.ErrorCode|null} [code] ShopBuyResp code
         * @property {proto.IShopShelf|null} [shelf] ShopBuyResp shelf
         * @property {number|Long|null} [addedBeans] ShopBuyResp addedBeans
         */

        /**
         * Constructs a new ShopBuyResp.
         * @memberof proto
         * @classdesc Represents a ShopBuyResp.
         * @implements IShopBuyResp
         * @constructor
         * @param {proto.IShopBuyResp=} [properties] Properties to set
         */
        function ShopBuyResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ShopBuyResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.ShopBuyResp
         * @instance
         */
        ShopBuyResp.prototype.code = 0;

        /**
         * ShopBuyResp shelf.
         * @member {proto.IShopShelf|null|undefined} shelf
         * @memberof proto.ShopBuyResp
         * @instance
         */
        ShopBuyResp.prototype.shelf = null;

        /**
         * ShopBuyResp addedBeans.
         * @member {number|Long} addedBeans
         * @memberof proto.ShopBuyResp
         * @instance
         */
        ShopBuyResp.prototype.addedBeans = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new ShopBuyResp instance using the specified properties.
         * @function create
         * @memberof proto.ShopBuyResp
         * @static
         * @param {proto.IShopBuyResp=} [properties] Properties to set
         * @returns {proto.ShopBuyResp} ShopBuyResp instance
         */
        ShopBuyResp.create = function create(properties) {
            return new ShopBuyResp(properties);
        };

        /**
         * Encodes the specified ShopBuyResp message. Does not implicitly {@link proto.ShopBuyResp.verify|verify} messages.
         * @function encode
         * @memberof proto.ShopBuyResp
         * @static
         * @param {proto.IShopBuyResp} message ShopBuyResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ShopBuyResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.shelf != null && Object.hasOwnProperty.call(message, "shelf"))
                $root.proto.ShopShelf.encode(message.shelf, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            if (message.addedBeans != null && Object.hasOwnProperty.call(message, "addedBeans"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.addedBeans);
            return writer;
        };

        /**
         * Encodes the specified ShopBuyResp message, length delimited. Does not implicitly {@link proto.ShopBuyResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ShopBuyResp
         * @static
         * @param {proto.IShopBuyResp} message ShopBuyResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ShopBuyResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ShopBuyResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ShopBuyResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ShopBuyResp} ShopBuyResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ShopBuyResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ShopBuyResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.shelf = $root.proto.ShopShelf.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 3: {
                        message.addedBeans = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ShopBuyResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ShopBuyResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ShopBuyResp} ShopBuyResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ShopBuyResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ShopBuyResp message.
         * @function verify
         * @memberof proto.ShopBuyResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ShopBuyResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 100:
                case 101:
                case 102:
                case 200:
                case 201:
                case 202:
                case 203:
                case 300:
                case 301:
                case 302:
                case 303:
                case 304:
                case 305:
                case 306:
                case 400:
                case 401:
                case 403:
                case 800:
                case 801:
                case 900:
                    break;
                }
            if (message.shelf != null && Object.hasOwnProperty.call(message, "shelf")) {
                let error = $root.proto.ShopShelf.verify(message.shelf, long + 1);
                if (error)
                    return "shelf." + error;
            }
            if (message.addedBeans != null && Object.hasOwnProperty.call(message, "addedBeans"))
                if (!$util.isInteger(message.addedBeans) && !(message.addedBeans && $util.isInteger(message.addedBeans.low) && $util.isInteger(message.addedBeans.high)))
                    return "addedBeans: integer|Long expected";
            return null;
        };

        /**
         * Creates a ShopBuyResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ShopBuyResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ShopBuyResp} ShopBuyResp
         */
        ShopBuyResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ShopBuyResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ShopBuyResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ShopBuyResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrUnknown":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServerBusy":
            case 4:
                message.code = 4;
                break;
            case "LoginAlreadyLogin":
            case 100:
                message.code = 100;
                break;
            case "LoginInvalidAccount":
            case 101:
                message.code = 101;
                break;
            case "LoginSectorNotFound":
            case 102:
                message.code = 102;
                break;
            case "BeanNotEnough":
            case 200:
                message.code = 200;
                break;
            case "MatchAlreadyInQueue":
            case 201:
                message.code = 201;
                break;
            case "MatchNotInQueue":
            case 202:
                message.code = 202;
                break;
            case "MatchAlreadyInRoom":
            case 203:
                message.code = 203;
                break;
            case "GomokuRoomNotFound":
            case 300:
                message.code = 300;
                break;
            case "GomokuNotYourTurn":
            case 301:
                message.code = 301;
                break;
            case "GomokuCellOccupied":
            case 302:
                message.code = 302;
                break;
            case "GomokuOutOfBounds":
            case 303:
                message.code = 303;
                break;
            case "GomokuAlreadyFinished":
            case 304:
                message.code = 304;
                break;
            case "GomokuDrawAlreadyPending":
            case 305:
                message.code = 305;
                break;
            case "GomokuDrawNoPending":
            case 306:
                message.code = 306;
                break;
            case "ChatEmptyContent":
            case 400:
                message.code = 400;
                break;
            case "ChatTooLong":
            case 401:
                message.code = 401;
                break;
            case "ChatNotInRoom":
            case 403:
                message.code = 403;
                break;
            case "ShopDailyLimit":
            case 800:
                message.code = 800;
                break;
            case "ShopOfferChanged":
            case 801:
                message.code = 801;
                break;
            case "GomokuReplayUnavailable":
            case 900:
                message.code = 900;
                break;
            }
            if (object.shelf != null) {
                if (!$util.isObject(object.shelf))
                    throw TypeError(".proto.ShopBuyResp.shelf: object expected");
                message.shelf = $root.proto.ShopShelf.fromObject(object.shelf, long + 1);
            }
            if (object.addedBeans != null)
                if ($util.Long)
                    message.addedBeans = $util.Long.fromValue(object.addedBeans, false);
                else if (typeof object.addedBeans === "string")
                    message.addedBeans = parseInt(object.addedBeans, 10);
                else if (typeof object.addedBeans === "number")
                    message.addedBeans = object.addedBeans;
                else if (typeof object.addedBeans === "object")
                    message.addedBeans = new $util.LongBits(object.addedBeans.low >>> 0, object.addedBeans.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a ShopBuyResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ShopBuyResp
         * @static
         * @param {proto.ShopBuyResp} message ShopBuyResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ShopBuyResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.code = options.enums === String ? "ErrOk" : 0;
                object.shelf = null;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.addedBeans = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.addedBeans = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            if (message.shelf != null && Object.hasOwnProperty.call(message, "shelf"))
                object.shelf = $root.proto.ShopShelf.toObject(message.shelf, options, q + 1);
            if (message.addedBeans != null && Object.hasOwnProperty.call(message, "addedBeans"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.addedBeans = typeof message.addedBeans === "number" ? BigInt(message.addedBeans) : $util.Long.fromBits(message.addedBeans.low >>> 0, message.addedBeans.high >>> 0, false).toBigInt();
                else if (typeof message.addedBeans === "number")
                    object.addedBeans = options.longs === String ? String(message.addedBeans) : message.addedBeans;
                else
                    object.addedBeans = options.longs === String ? $util.Long.prototype.toString.call(message.addedBeans) : options.longs === Number ? new $util.LongBits(message.addedBeans.low >>> 0, message.addedBeans.high >>> 0).toNumber() : message.addedBeans;
            return object;
        };

        /**
         * Converts this ShopBuyResp to JSON.
         * @function toJSON
         * @memberof proto.ShopBuyResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ShopBuyResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ShopBuyResp
         * @function getTypeUrl
         * @memberof proto.ShopBuyResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ShopBuyResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ShopBuyResp";
        };

        return ShopBuyResp;
    })();

    proto.ShopShelfPush = (function() {

        /**
         * Properties of a ShopShelfPush.
         * @memberof proto
         * @interface IShopShelfPush
         * @property {proto.IShopShelf|null} [shelf] ShopShelfPush shelf
         */

        /**
         * Constructs a new ShopShelfPush.
         * @memberof proto
         * @classdesc Represents a ShopShelfPush.
         * @implements IShopShelfPush
         * @constructor
         * @param {proto.IShopShelfPush=} [properties] Properties to set
         */
        function ShopShelfPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ShopShelfPush shelf.
         * @member {proto.IShopShelf|null|undefined} shelf
         * @memberof proto.ShopShelfPush
         * @instance
         */
        ShopShelfPush.prototype.shelf = null;

        /**
         * Creates a new ShopShelfPush instance using the specified properties.
         * @function create
         * @memberof proto.ShopShelfPush
         * @static
         * @param {proto.IShopShelfPush=} [properties] Properties to set
         * @returns {proto.ShopShelfPush} ShopShelfPush instance
         */
        ShopShelfPush.create = function create(properties) {
            return new ShopShelfPush(properties);
        };

        /**
         * Encodes the specified ShopShelfPush message. Does not implicitly {@link proto.ShopShelfPush.verify|verify} messages.
         * @function encode
         * @memberof proto.ShopShelfPush
         * @static
         * @param {proto.IShopShelfPush} message ShopShelfPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ShopShelfPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.shelf != null && Object.hasOwnProperty.call(message, "shelf"))
                $root.proto.ShopShelf.encode(message.shelf, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ShopShelfPush message, length delimited. Does not implicitly {@link proto.ShopShelfPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ShopShelfPush
         * @static
         * @param {proto.IShopShelfPush} message ShopShelfPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ShopShelfPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ShopShelfPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ShopShelfPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ShopShelfPush} ShopShelfPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ShopShelfPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ShopShelfPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.shelf = $root.proto.ShopShelf.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ShopShelfPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ShopShelfPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ShopShelfPush} ShopShelfPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ShopShelfPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ShopShelfPush message.
         * @function verify
         * @memberof proto.ShopShelfPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ShopShelfPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.shelf != null && Object.hasOwnProperty.call(message, "shelf")) {
                let error = $root.proto.ShopShelf.verify(message.shelf, long + 1);
                if (error)
                    return "shelf." + error;
            }
            return null;
        };

        /**
         * Creates a ShopShelfPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ShopShelfPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ShopShelfPush} ShopShelfPush
         */
        ShopShelfPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ShopShelfPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ShopShelfPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ShopShelfPush();
            if (object.shelf != null) {
                if (!$util.isObject(object.shelf))
                    throw TypeError(".proto.ShopShelfPush.shelf: object expected");
                message.shelf = $root.proto.ShopShelf.fromObject(object.shelf, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a ShopShelfPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ShopShelfPush
         * @static
         * @param {proto.ShopShelfPush} message ShopShelfPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ShopShelfPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.shelf = null;
            if (message.shelf != null && Object.hasOwnProperty.call(message, "shelf"))
                object.shelf = $root.proto.ShopShelf.toObject(message.shelf, options, q + 1);
            return object;
        };

        /**
         * Converts this ShopShelfPush to JSON.
         * @function toJSON
         * @memberof proto.ShopShelfPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ShopShelfPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ShopShelfPush
         * @function getTypeUrl
         * @memberof proto.ShopShelfPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ShopShelfPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ShopShelfPush";
        };

        return ShopShelfPush;
    })();

    proto.ShopShelf = (function() {

        /**
         * Properties of a ShopShelf.
         * @memberof proto
         * @interface IShopShelf
         * @property {string|null} [day] ShopShelf day
         * @property {Array.<proto.IShopItem>|null} [items] ShopShelf items
         */

        /**
         * Constructs a new ShopShelf.
         * @memberof proto
         * @classdesc Represents a ShopShelf.
         * @implements IShopShelf
         * @constructor
         * @param {proto.IShopShelf=} [properties] Properties to set
         */
        function ShopShelf(properties) {
            this.items = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ShopShelf day.
         * @member {string} day
         * @memberof proto.ShopShelf
         * @instance
         */
        ShopShelf.prototype.day = "";

        /**
         * ShopShelf items.
         * @member {Array.<proto.IShopItem>} items
         * @memberof proto.ShopShelf
         * @instance
         */
        ShopShelf.prototype.items = $util.emptyArray;

        /**
         * Creates a new ShopShelf instance using the specified properties.
         * @function create
         * @memberof proto.ShopShelf
         * @static
         * @param {proto.IShopShelf=} [properties] Properties to set
         * @returns {proto.ShopShelf} ShopShelf instance
         */
        ShopShelf.create = function create(properties) {
            return new ShopShelf(properties);
        };

        /**
         * Encodes the specified ShopShelf message. Does not implicitly {@link proto.ShopShelf.verify|verify} messages.
         * @function encode
         * @memberof proto.ShopShelf
         * @static
         * @param {proto.IShopShelf} message ShopShelf message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ShopShelf.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.day != null && Object.hasOwnProperty.call(message, "day"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.day);
            if (message.items != null && message.items.length)
                for (let i = 0; i < message.items.length; ++i)
                    $root.proto.ShopItem.encode(message.items[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ShopShelf message, length delimited. Does not implicitly {@link proto.ShopShelf.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ShopShelf
         * @static
         * @param {proto.IShopShelf} message ShopShelf message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ShopShelf.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ShopShelf message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ShopShelf
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ShopShelf} ShopShelf
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ShopShelf.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ShopShelf();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.day = reader.string();
                        break;
                    }
                case 2: {
                        if (!(message.items && message.items.length))
                            message.items = [];
                        message.items.push($root.proto.ShopItem.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ShopShelf message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ShopShelf
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ShopShelf} ShopShelf
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ShopShelf.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ShopShelf message.
         * @function verify
         * @memberof proto.ShopShelf
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ShopShelf.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.day != null && Object.hasOwnProperty.call(message, "day"))
                if (!$util.isString(message.day))
                    return "day: string expected";
            if (message.items != null && Object.hasOwnProperty.call(message, "items")) {
                if (!Array.isArray(message.items))
                    return "items: array expected";
                for (let i = 0; i < message.items.length; ++i) {
                    let error = $root.proto.ShopItem.verify(message.items[i], long + 1);
                    if (error)
                        return "items." + error;
                }
            }
            return null;
        };

        /**
         * Creates a ShopShelf message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ShopShelf
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ShopShelf} ShopShelf
         */
        ShopShelf.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ShopShelf)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ShopShelf: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ShopShelf();
            if (object.day != null)
                message.day = String(object.day);
            if (object.items) {
                if (!Array.isArray(object.items))
                    throw TypeError(".proto.ShopShelf.items: array expected");
                message.items = [];
                for (let i = 0; i < object.items.length; ++i) {
                    if (!$util.isObject(object.items[i]))
                        throw TypeError(".proto.ShopShelf.items: object expected");
                    message.items[i] = $root.proto.ShopItem.fromObject(object.items[i], long + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a ShopShelf message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ShopShelf
         * @static
         * @param {proto.ShopShelf} message ShopShelf
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ShopShelf.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.items = [];
            if (options.defaults)
                object.day = "";
            if (message.day != null && Object.hasOwnProperty.call(message, "day"))
                object.day = message.day;
            if (message.items && message.items.length) {
                object.items = [];
                for (let j = 0; j < message.items.length; ++j)
                    object.items[j] = $root.proto.ShopItem.toObject(message.items[j], options, q + 1);
            }
            return object;
        };

        /**
         * Converts this ShopShelf to JSON.
         * @function toJSON
         * @memberof proto.ShopShelf
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ShopShelf.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ShopShelf
         * @function getTypeUrl
         * @memberof proto.ShopShelf
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ShopShelf.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ShopShelf";
        };

        return ShopShelf;
    })();

    proto.ShopItem = (function() {

        /**
         * Properties of a ShopItem.
         * @memberof proto
         * @interface IShopItem
         * @property {number|null} [shopId] ShopItem shopId
         * @property {string|null} [name] ShopItem name
         * @property {number|null} [priceFen] ShopItem priceFen
         * @property {number|Long|null} [beans] ShopItem beans
         * @property {number|null} [dailyLimit] ShopItem dailyLimit
         * @property {number|null} [purchased] ShopItem purchased
         * @property {string|null} [iconKey] ShopItem iconKey
         */

        /**
         * Constructs a new ShopItem.
         * @memberof proto
         * @classdesc Represents a ShopItem.
         * @implements IShopItem
         * @constructor
         * @param {proto.IShopItem=} [properties] Properties to set
         */
        function ShopItem(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ShopItem shopId.
         * @member {number} shopId
         * @memberof proto.ShopItem
         * @instance
         */
        ShopItem.prototype.shopId = 0;

        /**
         * ShopItem name.
         * @member {string} name
         * @memberof proto.ShopItem
         * @instance
         */
        ShopItem.prototype.name = "";

        /**
         * ShopItem priceFen.
         * @member {number} priceFen
         * @memberof proto.ShopItem
         * @instance
         */
        ShopItem.prototype.priceFen = 0;

        /**
         * ShopItem beans.
         * @member {number|Long} beans
         * @memberof proto.ShopItem
         * @instance
         */
        ShopItem.prototype.beans = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ShopItem dailyLimit.
         * @member {number} dailyLimit
         * @memberof proto.ShopItem
         * @instance
         */
        ShopItem.prototype.dailyLimit = 0;

        /**
         * ShopItem purchased.
         * @member {number} purchased
         * @memberof proto.ShopItem
         * @instance
         */
        ShopItem.prototype.purchased = 0;

        /**
         * ShopItem iconKey.
         * @member {string} iconKey
         * @memberof proto.ShopItem
         * @instance
         */
        ShopItem.prototype.iconKey = "";

        /**
         * Creates a new ShopItem instance using the specified properties.
         * @function create
         * @memberof proto.ShopItem
         * @static
         * @param {proto.IShopItem=} [properties] Properties to set
         * @returns {proto.ShopItem} ShopItem instance
         */
        ShopItem.create = function create(properties) {
            return new ShopItem(properties);
        };

        /**
         * Encodes the specified ShopItem message. Does not implicitly {@link proto.ShopItem.verify|verify} messages.
         * @function encode
         * @memberof proto.ShopItem
         * @static
         * @param {proto.IShopItem} message ShopItem message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ShopItem.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.shopId != null && Object.hasOwnProperty.call(message, "shopId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.shopId);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
            if (message.priceFen != null && Object.hasOwnProperty.call(message, "priceFen"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.priceFen);
            if (message.beans != null && Object.hasOwnProperty.call(message, "beans"))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.beans);
            if (message.dailyLimit != null && Object.hasOwnProperty.call(message, "dailyLimit"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.dailyLimit);
            if (message.purchased != null && Object.hasOwnProperty.call(message, "purchased"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.purchased);
            if (message.iconKey != null && Object.hasOwnProperty.call(message, "iconKey"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.iconKey);
            return writer;
        };

        /**
         * Encodes the specified ShopItem message, length delimited. Does not implicitly {@link proto.ShopItem.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ShopItem
         * @static
         * @param {proto.IShopItem} message ShopItem message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ShopItem.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ShopItem message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ShopItem
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ShopItem} ShopItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ShopItem.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ShopItem();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.shopId = reader.int32();
                        break;
                    }
                case 2: {
                        message.name = reader.string();
                        break;
                    }
                case 3: {
                        message.priceFen = reader.int32();
                        break;
                    }
                case 4: {
                        message.beans = reader.int64();
                        break;
                    }
                case 5: {
                        message.dailyLimit = reader.int32();
                        break;
                    }
                case 6: {
                        message.purchased = reader.int32();
                        break;
                    }
                case 7: {
                        message.iconKey = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ShopItem message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ShopItem
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ShopItem} ShopItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ShopItem.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ShopItem message.
         * @function verify
         * @memberof proto.ShopItem
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ShopItem.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.shopId != null && Object.hasOwnProperty.call(message, "shopId"))
                if (!$util.isInteger(message.shopId))
                    return "shopId: integer expected";
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.priceFen != null && Object.hasOwnProperty.call(message, "priceFen"))
                if (!$util.isInteger(message.priceFen))
                    return "priceFen: integer expected";
            if (message.beans != null && Object.hasOwnProperty.call(message, "beans"))
                if (!$util.isInteger(message.beans) && !(message.beans && $util.isInteger(message.beans.low) && $util.isInteger(message.beans.high)))
                    return "beans: integer|Long expected";
            if (message.dailyLimit != null && Object.hasOwnProperty.call(message, "dailyLimit"))
                if (!$util.isInteger(message.dailyLimit))
                    return "dailyLimit: integer expected";
            if (message.purchased != null && Object.hasOwnProperty.call(message, "purchased"))
                if (!$util.isInteger(message.purchased))
                    return "purchased: integer expected";
            if (message.iconKey != null && Object.hasOwnProperty.call(message, "iconKey"))
                if (!$util.isString(message.iconKey))
                    return "iconKey: string expected";
            return null;
        };

        /**
         * Creates a ShopItem message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ShopItem
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ShopItem} ShopItem
         */
        ShopItem.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ShopItem)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ShopItem: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ShopItem();
            if (object.shopId != null)
                message.shopId = object.shopId | 0;
            if (object.name != null)
                message.name = String(object.name);
            if (object.priceFen != null)
                message.priceFen = object.priceFen | 0;
            if (object.beans != null)
                if ($util.Long)
                    message.beans = $util.Long.fromValue(object.beans, false);
                else if (typeof object.beans === "string")
                    message.beans = parseInt(object.beans, 10);
                else if (typeof object.beans === "number")
                    message.beans = object.beans;
                else if (typeof object.beans === "object")
                    message.beans = new $util.LongBits(object.beans.low >>> 0, object.beans.high >>> 0).toNumber();
            if (object.dailyLimit != null)
                message.dailyLimit = object.dailyLimit | 0;
            if (object.purchased != null)
                message.purchased = object.purchased | 0;
            if (object.iconKey != null)
                message.iconKey = String(object.iconKey);
            return message;
        };

        /**
         * Creates a plain object from a ShopItem message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ShopItem
         * @static
         * @param {proto.ShopItem} message ShopItem
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ShopItem.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.shopId = 0;
                object.name = "";
                object.priceFen = 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.beans = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.beans = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.dailyLimit = 0;
                object.purchased = 0;
                object.iconKey = "";
            }
            if (message.shopId != null && Object.hasOwnProperty.call(message, "shopId"))
                object.shopId = message.shopId;
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                object.name = message.name;
            if (message.priceFen != null && Object.hasOwnProperty.call(message, "priceFen"))
                object.priceFen = message.priceFen;
            if (message.beans != null && Object.hasOwnProperty.call(message, "beans"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.beans = typeof message.beans === "number" ? BigInt(message.beans) : $util.Long.fromBits(message.beans.low >>> 0, message.beans.high >>> 0, false).toBigInt();
                else if (typeof message.beans === "number")
                    object.beans = options.longs === String ? String(message.beans) : message.beans;
                else
                    object.beans = options.longs === String ? $util.Long.prototype.toString.call(message.beans) : options.longs === Number ? new $util.LongBits(message.beans.low >>> 0, message.beans.high >>> 0).toNumber() : message.beans;
            if (message.dailyLimit != null && Object.hasOwnProperty.call(message, "dailyLimit"))
                object.dailyLimit = message.dailyLimit;
            if (message.purchased != null && Object.hasOwnProperty.call(message, "purchased"))
                object.purchased = message.purchased;
            if (message.iconKey != null && Object.hasOwnProperty.call(message, "iconKey"))
                object.iconKey = message.iconKey;
            return object;
        };

        /**
         * Converts this ShopItem to JSON.
         * @function toJSON
         * @memberof proto.ShopItem
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ShopItem.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ShopItem
         * @function getTypeUrl
         * @memberof proto.ShopItem
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ShopItem.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ShopItem";
        };

        return ShopItem;
    })();

    return proto;
})();

export { $root as default };
