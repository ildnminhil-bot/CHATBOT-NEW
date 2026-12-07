const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder().setName('serverinfo').setDescription('Xem thong tin server hien tai'),
  async execute(interaction) {
    const guild = interaction.guild;
    const embed = new EmbedBuilder()
      .setTitle(guild.name)
      .setThumbnail(guild.iconURL({ size: 256 }))
      .addFields(
        { name: 'Chu server', value: `<@${guild.ownerId}>`, inline: true },
        { name: 'So thanh vien', value: `${guild.memberCount}`, inline: true },
        { name: 'So kenh', value: `${guild.channels.cache.size}`, inline: true },
        { name: 'So vai tro', value: `${guild.roles.cache.size}`, inline: true },
        { name: 'Tao luc', value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:R>`, inline: true },
        { name: 'Muc boost', value: `Level ${guild.premiumTier} (${guild.premiumSubscriptionCount || 0} boost)`, inline: true },
      )
      .setColor(0x57f287);

    await interaction.reply({ embeds: [embed] });
  },
};
