const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('userinfo')
    .setDescription('Xem thong tin cua mot thanh vien')
    .addUserOption((opt) => opt.setName('thanh-vien').setDescription('Thanh vien can xem (mac dinh: ban)').setRequired(false)),
  async execute(interaction) {
    const target = interaction.options.getUser('thanh-vien') || interaction.user;
    const member = await interaction.guild.members.fetch(target.id).catch(() => null);

    const embed = new EmbedBuilder()
      .setTitle(`Thong tin: ${target.tag}`)
      .setThumbnail(target.displayAvatarURL({ size: 256 }))
      .addFields(
        { name: 'ID', value: target.id, inline: true },
        { name: 'Tai khoan tao luc', value: `<t:${Math.floor(target.createdTimestamp / 1000)}:R>`, inline: true },
      )
      .setColor(0x5865f2);

    if (member) {
      embed.addFields(
        { name: 'Tham gia server luc', value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>`, inline: true },
        { name: 'Vai tro', value: member.roles.cache.map((r) => r.toString()).filter((r) => r !== '@everyone').join(', ') || 'Khong co', inline: false },
      );
    }

    await interaction.reply({ embeds: [embed] });
  },
};
