const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder().setName('stats').setDescription('Xem thong ke tong quan cua bot'),
  async execute(interaction) {
    const client = interaction.client;
    const embed = new EmbedBuilder()
      .setTitle('Thong ke Bot')
      .addFields(
        { name: 'So server', value: `${client.guilds.cache.size}`, inline: true },
        { name: 'So nguoi dung (cache)', value: `${client.users.cache.size}`, inline: true },
        { name: 'So lenh', value: `${client.commands.size}`, inline: true },
        { name: 'Bo nho RAM dang dung', value: `${(process.memoryUsage().rss / 1024 / 1024).toFixed(1)} MB`, inline: true },
        { name: 'Phien ban discord.js', value: require('discord.js').version, inline: true },
        { name: 'Phien ban Node.js', value: process.version, inline: true },
      )
      .setColor(0xeb459e);
    await interaction.reply({ embeds: [embed] });
  },
};
