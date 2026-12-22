// Paste your published Google Sheet CSV link here (see README).
const SHEET_CSV = "";
// Format: Name|code|paper name:minutes;...   The paper number must come first.
const S = "1 Multiple choice:60;2 Theory:105;3 Practical:90;4 Alternative to practical:60";
const I = "1 MCQ Core:45;2 MCQ Extended:45;3 Theory Core:75;4 Theory Extended:75;5 Practical:75;6 Alternative to practical:60";
const A = "1 Multiple choice:75;2 AS structured:75;3 Practical:120;4 A Level structured:120;5 Planning and analysis:75";
const two = m => `1 Paper 1:${m};2 Paper 2:${m}`;
const BOARDS = {
"O Level": [
"Accounting|7707|1 Multiple choice:75;2 Structured:105","Additional Mathematics|4037|"+two(120),"Biology|5090|"+S,"Business Studies|7115|"+two(90),"Chemistry|5070|"+S,"Commerce|7100|1 Multiple choice:60;2 Written:120","Computer Science|2210|"+two(105),"Economics|2281|1 Multiple choice:45;2 Structured:135","English Language|1123|1 Reading:120;2 Writing:120","Islamiyat|2058|"+two(90),"Mathematics D|4024|1 Non-calculator:120;2 Calculator:120","Pakistan Studies|2059|1 History and culture:90;2 Environment:90","Physics|5054|"+S,"Sociology|2251|"+two(105),"Urdu (Second Language)|3248|"+two(105)],
"IGCSE": [
"Accounting|0452|1 Multiple choice:75;2 Structured:105","Additional Mathematics|0606|"+two(120),"Biology|0610|"+I,"Business Studies|0450|"+two(90),"Chemistry|0620|"+I,"Computer Science|0478|"+two(105),"Economics|0455|1 Multiple choice:45;2 Structured:135","English (First Language)|0500|1 Reading:120;2 Writing:120","English (Second Language)|0510|1 Reading and writing:120;2 Listening:50","ICT|0417|1 Theory:90;2 Practical:135;3 Practical:135","Mathematics|0580|1 Core non-calculator:90;2 Extended non-calculator:120;3 Core calculator:90;4 Extended calculator:120","Physics|0625|"+I],
"A Level": [
"Accounting|9706|1 Multiple choice:60;2 Fundamentals:105;3 Financial accounting:90;4 Cost and management:60","Biology|9700|"+A,"Business|9609|1 Concepts 1:75;2 Concepts 2:90;3 Decision-making:105;4 Strategy:75","Chemistry|9701|"+A,"Computer Science|9618|1 Theory:90;2 Problem solving:120;3 Advanced theory:90;4 Practical:150","Economics|9708|1 AS multiple choice:60;2 AS essays:120;3 A Level multiple choice:75;4 A Level essays:120","Further Mathematics|9231|1 Further Pure 1:120;2 Further Pure 2:120;3 Further Mechanics:90;4 Further Statistics:90","Law|9084|1 Paper 1:90;2 Paper 2:90;3 Paper 3:90;4 Paper 4:90","Mathematics|9709|1 Pure 1:110;2 Pure 2:75;3 Pure 3:110;4 Mechanics:75;5 Statistics 1:75;6 Statistics 2:75","Physics|9702|"+A,"Psychology|9990|1 Approaches:90;2 Research methods:90;3 Specialist options:90;4 Issues and debates:90"]
};
const SOON = ["Edexcel","AQA","IB","AKU-EB","Federal Board"];
