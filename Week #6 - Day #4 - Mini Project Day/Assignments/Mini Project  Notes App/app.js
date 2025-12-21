#!/usr/bin/env node

const chalk = require('chalk');
const _ = require('lodash');
const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');
const notes = require('./notes');

const cli = yargs(hideBin(process.argv));

function printDivider() {
  console.log(chalk.dim('-'.repeat(40)));
}

function printNote(note) {
  printDivider();
  console.log(`${chalk.bold.cyan('Title:')} ${chalk.white(note.title)}`);
  console.log(`${chalk.bold.cyan('Body:')} ${chalk.white(note.body)}`);
  console.log(`${chalk.dim('Created at:')} ${chalk.gray(new Date(note.createdAt).toLocaleString('en-US'))}`);
  printDivider();
}

cli
  .scriptName('node app')
  .usage(`${chalk.bold('Usage:')} $0 <command> [options]`)
  .command(
    'add',
    'Add a new note',
    (command) =>
      command
        .option('title', {
          alias: 't',
          describe: 'Title of the note',
          type: 'string',
          demandOption: true
        })
        .option('body', {
          alias: 'b',
          describe: 'Body of the note',
          type: 'string',
          demandOption: true
        })
        .example('$0 add --title="Plan" --body="Meeting at 10"'),
    (argv) => {
      try {
        const note = notes.addNote({ title: argv.title, body: argv.body });
        console.log(chalk.green('Note added successfully.'));
        printNote(note);
      } catch (error) {
        if (error.code === 'E_NOTE_EXISTS') {
          console.error(chalk.red('Note already exists'));
        } else {
          console.error(chalk.red(error.message));
        }
      }
    }
  )
  .command(
    'list',
    'List all notes',
    (command) => command,
    () => {
      const allNotes = notes.listNotes();

      if (_.isEmpty(allNotes)) {
        console.log(chalk.yellow('No notes saved yet.'));
        return;
      }

      console.log(chalk.bold(`Found ${allNotes.length} note(s):`));
      allNotes.forEach((note, index) => {
        console.log(chalk.cyan(`${index + 1}. ${note.title}`));
      });
    }
  )
  .command(
    'read',
    'Read a specific note',
    (command) =>
      command
        .option('title', {
          alias: 't',
          describe: 'Title of the note to read',
          type: 'string',
          demandOption: true
        })
        .example('$0 read --title="Plan"'),
    (argv) => {
      const note = notes.findNote(argv.title);

      if (!note) {
        console.error(chalk.red('Note not found'));
        return;
      }

      console.log(chalk.green('Note found:'));
      printNote(note);
    }
  )
  .command(
    'remove',
    'Remove a note',
    (command) =>
      command
        .option('title', {
          alias: 't',
          describe: 'Title of the note to remove',
          type: 'string',
          demandOption: true
        })
        .example('$0 remove --title="Plan"'),
    (argv) => {
      try {
        notes.removeNote(argv.title);
        console.log(chalk.green('Note removed successfully.'));
      } catch (error) {
        if (error.code === 'E_NOTE_MISSING') {
          console.error(chalk.red('Note not found'));
        } else {
          console.error(chalk.red(error.message));
        }
      }
    }
  )
  .demandCommand(1, chalk.yellow('Please specify at least one command.'))
  .strictCommands()
  .recommendCommands()
  .fail((msg, err) => {
    if (msg) {
      console.error(chalk.red('command not recognized'));
    }
    if (err && !msg) {
      console.error(chalk.red(err.message));
    }
    process.exit(1);
  })
  .alias('h', 'help')
  .alias('v', 'version')
  .wrap(Math.min(cli.terminalWidth(), 100))
  .epilog('Notes project - End of Line Academy')
  .parse();
