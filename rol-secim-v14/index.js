const {
  Client,
  GatewayIntentBits,
  Partials,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  PermissionsBitField,
  SlashCommandBuilder,
  REST,
  Routes,
} = require("discord.js");

// CONFIG
const config = {
  token: "TOKEN", //BOT TOKENİ YAZ
  clientId: "CLIENT_ID",  //BOT ID YAZ
  guildId: "GUILD_ID",  // VE SUNUCU ID YAZ KANKAM

  roles: [
    "ROLE_ID_1",  //ROLLERİN İD SİNİ KOPYALA SIRA SIRA KESME İŞARETLERİ ARASINA YAPIŞTIR
    "ROLE_ID_2",
    "ROLE_ID_3",
    "ROLE_ID_4",
    "ROLE_ID_5",
    "ROLE_ID_6",
  ],
};

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
  partials: [Partials.Channel],
});

// BOT READY
client.once("ready", () => {
  console.log(`${client.user.tag} aktif!`);

  client.user.setPresence({
    activities: [{ name: "Shadex And Worex.INC" }],
    status: "online",
  });
});

// SLASH COMMAND REGISTER
const commands = [
  new SlashCommandBuilder()
    .setName("setup")
    .setDescription("Rol seçim menüsünü gönderir")
    .setDefaultMemberPermissions(PermissionsBitField.Flags.Administrator),
];

const rest = new REST({ version: "10" }).setToken(config.token);

(async () => {
  try {
    await rest.put(Routes.applicationGuildCommands(config.clientId, config.guildId), {
      body: commands,
    });
    console.log("Slash komutlar yüklendi.");
  } catch (error) {
    console.error(error);
  }
})();

// INTERACTION
client.on("interactionCreate", async (interaction) => {
  // COMMAND
  if (interaction.isChatInputCommand()) {
    if (interaction.commandName === "setup") {
      const embed = new EmbedBuilder()
        .setColor("Blue")
        .setTitle("Rol Seçim Paneli")
        .setDescription(
          "Aşağıdaki butonlara tıklayarak istediğin rolü alabilirsin."
        );

      const row1 = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId("rol_1")
          .setLabel("Rol 1")
          .setStyle(ButtonStyle.Primary),
        new ButtonBuilder()
          .setCustomId("rol_2")
          .setLabel("Rol 2")
          .setStyle(ButtonStyle.Primary),
        new ButtonBuilder()
          .setCustomId("rol_3")
          .setLabel("Rol 3")
          .setStyle(ButtonStyle.Primary)
      );

      const row2 = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId("rol_4")
          .setLabel("Rol 4")
          .setStyle(ButtonStyle.Secondary),
        new ButtonBuilder()
          .setCustomId("rol_5")
          .setLabel("Rol 5")
          .setStyle(ButtonStyle.Secondary),
        new ButtonBuilder()
          .setCustomId("rol_6")
          .setLabel("Rol 6")
          .setStyle(ButtonStyle.Secondary)
      );

      await interaction.reply({ embeds: [embed], components: [row1, row2] });
    }
  }

  // BUTTON
  if (interaction.isButton()) {
    const member = interaction.member;

    const roleMap = {
      rol_1: config.roles[0],
      rol_2: config.roles[1],
      rol_3: config.roles[2],
      rol_4: config.roles[3],
      rol_5: config.roles[4],
      rol_6: config.roles[5],
    };

    const roleId = roleMap[interaction.customId];
    if (!roleId) return;

    const role = interaction.guild.roles.cache.get(roleId);
    if (!role) return interaction.reply({ content: "Rol bulunamadı", ephemeral: true });

    if (member.roles.cache.has(roleId)) {
      await member.roles.remove(roleId);
      return interaction.reply({
        content: `${role.name} rolü kaldırıldı.`,
        ephemeral: true,
      });
    } else {
      await member.roles.add(roleId);
      return interaction.reply({
        content: `${role.name} rolü verildi.`,
        ephemeral: true,
      });
    }
  }
});

client.login(config.token);
