# Talk with Tomas, 4 March 2027

Notes, not a transcript. T is Tomas, W is the writer.

**W: What does the reminder do, exactly?**
T: You set the number of days. Say 3. Then every open bill that is due in three days or less gets one email when you run `remind`.

**W: When I run it? It does not run by itself?**
T: No. People think it does. You run it, or you put it in the task scheduler of the computer. Ines runs it every morning.

**W: What if a bill is already late?**
T: Nothing. It is a reminder before the date, not a warning after it. I think we should have both, but we do not.

**W: How many days can I set?**
T: Up to 60, I think. Or 30. Look in the code.

**W: And zero?**
T: Zero is off.

**W: What happens with customers without an address?**
T: They are skipped. It is in the log, but nobody reads the log.

**W: Does the program have to be restarted after a change in the settings?**
T: The API, yes, because it keeps running. The commands read the file each time.

**W: Can you send a second reminder?**
T: No. One for each bill. Somebody wrote yes in the FAQ, that is wrong.

**W: Why files and not a database?**
T: Ines backs up one folder and she is done. A database would need somebody to look after it. The price is that two people cannot write at the same moment.
