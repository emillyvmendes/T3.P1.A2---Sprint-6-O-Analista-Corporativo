const mongoose = require('mongoose');

// Schema para armazenar tanto as mensagens do usuário quanto as da IA
const MensagemSchema = new mongoose.Schema({
  usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true, index: true },
  imagemUrl: { type: String },
  role: {
    type: String,
    enum: ['user', 'model'],
    required: true,
  },
  conteudo: {
    type: String,
    required: true,
  },
  dataCriacao: {
    type: Date,
    default: Date.now,
  },
});

MensagemSchema.index({ usuarioId: 1, dataCriacao: -1 });

const Mensagem = mongoose.model('Mensagem', MensagemSchema);

module.exports = Mensagem;