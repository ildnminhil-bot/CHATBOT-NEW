const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder().setName('invite').setDescription('Lay link moi bot vao server khac'),
  async execute(interaction) {
    const link = `https://discord.com/api/oauth2/authorize?client_id=${interaction.client.user.id}&permissions=8&scope=bot%20applications.commands`;
    await interaction.reply(`Moi toi vao server cua ban bang link sau:\n${link}`);
  },
};
