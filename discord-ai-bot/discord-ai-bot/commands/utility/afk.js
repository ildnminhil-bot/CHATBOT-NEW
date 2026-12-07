const { SlashCommandBuilder, MessageFlags } = require('discord.js');

const afkUsers = new Map(); // userId -> { reason, since }
module.exports = {
  afkUsers,
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('afk')
    .setDescription('Danh dau ban dang AFK (vang mat)')
    .addStringOption((opt) => opt.setName('ly-do').setDescription('Ly do AFK').setRequired(false)),
  async execute(interaction) {
    const reason = interaction.options.getString('ly-do') || 'Khong co ly do';
    afkUsers.set(interaction.user.id, { reason, since: Date.now() });
    await interaction.reply(`Da danh dau ban la AFK: ${reason}`);
  },
};
