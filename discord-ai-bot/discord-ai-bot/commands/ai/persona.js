const { SlashCommandBuilder, MessageFlags } = require('discord.js');
const memory = require('../../utils/memoryStore');
const config = require('../../config');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('persona')
    .setDescription('Dat tinh cach / vai tro cho AI khi noi chuyen voi ban')
    .addStringOption((opt) =>
      opt
        .setName('mo-ta')
        .setDescription('Vi du: "Ban la mot hai huoc gia", "Ban la gia su Toan"...')
        .setRequired(false),
    ),
  async execute(interaction) {
    const desc = interaction.options.getString('mo-ta');

    if (!desc) {
      const current = memory.getPersona(interaction.user.id);
      return interaction.reply({
        content: `Persona hien tai cua ban:\n> ${current}`,
        flags: MessageFlags.Ephemeral,
      });
    }

    memory.setPersona(interaction.user.id, desc);
    memory.resetHistory(interaction.user.id);
    await interaction.reply({
      content: `Da cap nhat persona moi cho AI:\n> ${desc}\n(Lich su hoi thoai cu da duoc xoa de ap dung persona moi.)`,
      flags: MessageFlags.Ephemeral,
    });
  },
};
