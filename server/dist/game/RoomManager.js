import { GameRoom } from './GameRoom.js';
export class RoomManager {
    rooms = new Map();
    codeToRoomId = new Map();
    playerToRoomId = new Map();
    onBroadcast;
    onMatchEnd;
    constructor(onBroadcast, onMatchEnd) {
        this.onBroadcast = onBroadcast;
        this.onMatchEnd = onMatchEnd;
        this.seedDefaultPublicRooms();
    }
    seedDefaultPublicRooms() {
        this.createRoom({
            mode: 'arena',
            subMode: 'arena',
            mapId: 'neon-cyber',
            arenaSize: 'medium',
            maxPlayers: 50,
            isPrivate: false,
            allowBots: false,
            botCount: 0,
            matchDurationSec: 0,
            roomName: 'Neon Cyber Public Arena #1',
        });
        this.createRoom({
            mode: 'battle_royale',
            subMode: 'battle_royale',
            mapId: 'lava-world',
            arenaSize: 'large',
            maxPlayers: 40,
            isPrivate: false,
            allowBots: false,
            botCount: 0,
            matchDurationSec: 300,
            roomName: 'Volcanic Battle Royale #1',
        });
        this.createRoom({
            mode: 'team',
            subMode: 'team',
            mapId: 'space-arena',
            arenaSize: 'medium',
            maxPlayers: 30,
            isPrivate: false,
            allowBots: false,
            botCount: 0,
            matchDurationSec: 180,
            roomName: 'Cosmic Team Clash (Red vs Blue)',
        });
    }
    generateRoomCode() {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let code = '';
        do {
            code = '';
            for (let i = 0; i < 6; i++) {
                code += chars[Math.floor(Math.random() * chars.length)];
            }
        } while (this.codeToRoomId.has(code));
        return code;
    }
    createRoom(settings, hostPlayerId) {
        const roomId = `room-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
        const roomCode = settings.isPrivate ? this.generateRoomCode() : undefined;
        const room = new GameRoom(roomId, settings, this.onBroadcast, this.onMatchEnd, roomCode, hostPlayerId);
        this.rooms.set(roomId, room);
        if (roomCode) {
            this.codeToRoomId.set(roomCode, roomId);
        }
        return room;
    }
    findOrCreatePublicRoom(mode, mapId, allowBots = false) {
        for (const room of this.rooms.values()) {
            if (!room.settings.isPrivate &&
                room.mode === mode &&
                room.status !== 'ended' &&
                room.getHumanCount() < room.settings.maxPlayers &&
                (!mapId || room.mapId === mapId) &&
                room.settings.allowBots === allowBots) {
                return room;
            }
        }
        return this.createRoom({
            mode,
            subMode: mode,
            mapId: mapId || (mode === 'battle_royale' ? 'lava-world' : mode === 'team' ? 'space-arena' : 'neon-cyber'),
            arenaSize: mode === 'battle_royale' ? 'large' : 'medium',
            maxPlayers: mode === 'battle_royale' ? 40 : 50,
            isPrivate: false,
            allowBots,
            botCount: allowBots ? 8 : 0,
            matchDurationSec: mode === 'team' ? 180 : 300,
            roomName: `${mode.toUpperCase()} Arena`,
        });
    }
    getRoom(roomId) {
        return this.rooms.get(roomId);
    }
    getRoomByCode(code) {
        const roomId = this.codeToRoomId.get(code.trim().toUpperCase());
        return roomId ? this.rooms.get(roomId) : undefined;
    }
    setPlayerRoom(playerId, roomId) {
        this.playerToRoomId.set(playerId, roomId);
    }
    getPlayerRoom(playerId) {
        const rid = this.playerToRoomId.get(playerId);
        return rid ? this.rooms.get(rid) : undefined;
    }
    clearPlayerRoom(playerId) {
        this.playerToRoomId.delete(playerId);
    }
    listPublicRooms() {
        const list = [];
        for (const room of this.rooms.values()) {
            if (!room.settings.isPrivate) {
                list.push(room.getSummary());
            }
        }
        return list;
    }
    restartEndedRoom(roomId) {
        const room = this.rooms.get(roomId);
        if (!room)
            return;
        if (room.status === 'ended' && !room.settings.isPrivate) {
            setTimeout(() => {
                if (this.rooms.has(roomId) && room.status === 'ended') {
                    room.startMatch();
                }
            }, 6000);
        }
    }
}
