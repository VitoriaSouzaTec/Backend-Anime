module.exports = (io, socket) => {
    socket.on('joinGroup', (groupId) => {
        socket.join(groupId)
        console.log(`Usuario ${socket.id} entrou no grupo ${groupId}` )
    })

    socket.on('sendMessage', ({groupId, message, sender}) => {
        const payload = {
            sender,
            message,
            timestamp: new Date()
        }

        socket.to(groupId).emit('receiveMessage', payload)
        //opcional notificar usuario que enviou a mensagem
        socket.emit('receiveMessage', payload)

    })
}

///webScoket consome muita memoria ram