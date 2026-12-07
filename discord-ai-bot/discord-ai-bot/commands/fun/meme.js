const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fetch = require('node-fetch');

module.exports = {
  cooldown: 5,
  data: new SlashCommandBuilder().setName('meme').setDescription('Lay mot meme ngau nhien tu Reddit'),
  async execute(interaction) {
    await interaction.deferReply();
    try {
      const res = await fetch('https://meme-api.com/gimme');
      const data = await res.json();

      if (!data || !data.url) {
        return interaction.editReply('Khong lay duoc meme luc nay, thu lai sau nhe.');
      }

      const embed = new EmbedBuilder()
        .setTitle(data.title || 'Meme')
        .setImage(data.url)
        .setURL(data.postLink || null)
        .setFooter({ text: `👍 ${data.ups ?? 0} | r/${data.subreddit ?? 'memes'}` })
        .setColor(0xffa500);

      await interaction.editReply({ embeds: [embed] });
    } catch (err) {
      await interaction.editReply(`Khong the lay meme: ${err.message}`);
    }
  },
};
