/*==========================================================================
  DIGITAL LABORATORY
  ----------------------------------------------------------------------
  THIS IS THE ONLY FILE YOU NEED TO EDIT FOR CONTENT.
  Every piece of text, link, video and code shown on the website is
  read from this file. Nothing is hard-coded inside the UI.

  HOW TO UPDATE:
    1. STUDENT      -> change photo / name / id / section / faculty / profession
    2. SUBJECT CODE -> change labMeta.subjectCode
    3. EXPERIMENTS   -> edit or append objects in the `experiments` array
    4. SECTIONS     -> the `sections` array of any experiment. Add or remove
                        freely; the website renders however many you define.
    5. VIDEOS       -> drop .mp4 files into assets/videos/ using the exact
                        filenames listed in assets/videos/README.txt
    6. CODE         -> replace the `code` string for any section
    7. MODULES      -> the `modules` array maps the syllabus to experiments
    8. TOOLS        -> the `tools` array lists libraries the experiments use

  After editing, just refresh the browser. No build step, no server needed.
==========================================================================*/

/* -------------------------------------------------------------------------
   1. LABORATORY BRANDING
   ------------------------------------------------------------------------- */
var laboratory = {
  name: "Digital Laboratory",
  shortMark: "SK",
  secondary: "Student Record",
  tagline: "Digital Laboratory"
};

var labMeta = {
  subjectCode: "22DS102006",   // Digital Laboratory
  academicYear: "2025 - 2026",
  department: "B.Tech - CSE (Data Science)",
  college: "Mohan Babu University",
  copyrightYear: "2026",
  footerNote: "Coursework and experiments."
};

/* -------------------------------------------------------------------------
   2. STUDENT DETAILS  (shown on the ID card, right side of page 1)
   photo accepts a file path OR leave it empty "" to keep the placeholder.
   ------------------------------------------------------------------------- */
var student = {
  "photo": "assets/img/student-photo.webp",
  "name": "SURIVI SHIVA KUMAR",
  "idNumber": "24102A030120",
  "section": "CSE-DS-2",
  "faculty": "S. Bosu Babu",
  "profession": "Assistant Professor",
  "degree": "B.Tech",
  "branch": "CSE - Data Science",
  "college": "Mohan Babu University",
  "graduation": "2028",
  "cgpa": "9.07",
  "email": "",
  "phone": ""
};

/* -------------------------------------------------------------------------
   2b. SOCIAL / PROFILE LINKS
   -------------------------------------------------------------------------
   Shown as the three small circular icons on the Student Card (and in the
   site footer). Leave a URL as "" to keep that icon inactive; fill it in
   from the Edit Student Card dialog to make it a live link.

   githubUrl / linkedinUrl / instagramUrl expect the full profile address,
   for example "https://www.linkedin.com/in/your-handle/"
   ------------------------------------------------------------------------- */
var social = {
  githubUrl: "https://github.com/surivishivakumar",
  githubLabel: "surivishivakumar",
  linkedinUrl: "https://www.linkedin.com/in/shiva-kumar-surivi-b946b8422/?isSelfProfile=true",
  linkedinLabel: "Shiva kumar Surivi",
  instagramUrl: "https://www.instagram.com/its_me_shiva_kumar__/",
  instagramLabel: "",
  email: ""                         // optional, e.g. "you@example.com"
};

/* -------------------------------------------------------------------------
   3. EXPERIMENTS
   -------------------------------------------------------------------------
   Each experiment supports:
     id             unique number shown as "Experiment <id>"
     name           title used by search and across every page
     tagline        one-line description shown on the preview card
     previewVideo   10 second hover preview, played on mouse-over
     youtubeVideo   YouTube ID (e.g. "dQw4w9WgXcQ") or a full URL
     youtubeLink    full watch URL, shown as a clickable link
     githubLink     repository URL, shown as a clickable link
     summary        the "Summary of Experiment" paragraph
     sections       A / B / C ... any number of parts, any letters

     Optional fields (leave them out when not needed):
     objective      what the experiment sets out to show, printed on Overview
     output         the result the experiment produces, printed on Overview
     module         module number for an experiment that is not in the syllabus
     tools          array of library names, matched on the Tools page
     sourcePath     folder / file this experiment was written in, e.g. Exp5
     sourceFiles    array of file names inside that folder

   Each section supports:
     id          short url-safe key used in the address bar
     letter      the label shown in the UI ("A", "B", "B(i)" ...)
     title       short descriptive title
     video       path to that part's screen-recording
     code        the source code, shown with line numbers and highlighting
     outputImage optional image of the plotted output, shown under the video
   ------------------------------------------------------------------------- */

var experiments = [
  {
    "id": 1,
    "name": "Import and Export in CSV, JSON and Excel Formats",
    "tagline": "Creating a DataFrame and persisting it to CSV, JSON and Excel with pandas.",
    "previewVideo": "assets/videos/exp1-preview.mp4",
    "youtubeVideo": "",
    "youtubeLink": "",
    "githubLink": "",
    "summary": "This experiment demonstrates how tabular data is created in Python and persisted back out again using pandas. A Student DataFrame is built from a Python dictionary and inspected with `print()`, `head()` and `shape` to confirm its structure and row count. The same DataFrame is then written three different ways. It is exported to a CSV file with `to_csv()` and read back with `read_csv()` to confirm the round trip preserved the data. Next it is written to a JSON file using `to_json()` with record orientation and pretty indentation, and verified with `read_json()`. Finally it is saved as an Excel workbook with `to_excel()` using a named sheet, and reloaded with `read_excel()`. The practical outcome is an understanding of which pandas function to use for each of the three most common flat-file formats, and how the `orient`, `index` and `sheet_name` arguments change the stored result.",
    "sections": [
      {
        "id": "a",
        "letter": "A",
        "title": "Creating a DataFrame and writing it to CSV",
        "youtubeVideo": "",
        "video": "assets/videos/exp1-a.mp4",
        "code": "import pandas as pd\n\nstudents={\n    \"Name\":[\"shiva\",\"Jai simha\",\"harsha\"],\n    \"Roll_no\":[120,110,74],\n    \"Dept\":[\"DS\",\"AIML\",\"CSE\"]\n}\ndf=pd.DataFrame(students)\nprint(df)\nprint(\"\\n\")\nprint(df.head(2))\nprint(\"\\n\")\nprint(df.shape)\n\ndf.to_csv(\"StudentOutputs.csv\",index=False)\nprint(\"CSV file created\")\n\ndf2 = pd.read_csv(\"StudentOutputs.csv\")\nprint(df2)",
        "notes": "WHAT THIS DOES\nBuilds a DataFrame from a Python dict of three\nstudents, inspects it, saves it as CSV, then reads\nthe CSV back to prove the round trip works.\n\nKEY POINTS\n- pd.DataFrame(dict) turns column lists into a table\n- print(df) shows every row; head(2) shows the first 2\n- df.shape returns (rows, columns) -> (3, 3)\n- to_csv(..., index=False) leaves out the row numbers\n- read_csv parses the text file back into a DataFrame\n\nWATCH OUT\n- index=False matters: without it each read/write\n  cycle grows an unnamed first column\n- df2 is a NEW DataFrame, not the same object as df",
        "outputImage": ""
      },
      {
        "id": "b",
        "letter": "B",
        "title": "Exporting and reading a JSON file",
        "youtubeVideo": "",
        "video": "assets/videos/exp1-b.mp4",
        "code": "df2.to_json(\n    \"Student.json\",\n    orient=\"records\",\n    indent=4\n)\nprint(\"JSON file created\")\n\ndf3=pd.read_json(\"Student.json\")\nprint(df3)",
        "notes": "WHAT THIS DOES\nWrites the DataFrame from part A to JSON, reads it\nback, and shows the two orientations you will meet.\n\nKEY POINTS\n- orient='records' -> one JSON object per row\n- orient='columns' would nest the data by column\n- indent=4 makes the saved file readable to humans\n- read_json recovers the column names on the way back\n- this part reuses df2, so part A must run first\n\nWATCH OUT\n- JSON keeps the index unless you use orient='table'\n- to_json writes no type tags, so a column of ids can\n  come back as text rather than numbers\n- Sections run in order: A creates df2, B needs it",
        "outputImage": ""
      },
      {
        "id": "c",
        "letter": "C",
        "title": "Exporting and reading an Excel workbook",
        "youtubeVideo": "",
        "video": "assets/videos/exp1-c.mp4",
        "code": "df3.to_excel(\n    \"Student.xlsx\",\n    sheet_name=\"Student Details\",\n    index=False\n)\nprint(\"Excel file created\")\n\ndf4 = pd.read_excel(\n    \"Student.xlsx\",\n    sheet_name=\"Student Details\"\n)\nprint(df4)",
        "notes": "WHAT THIS DOES\nSaves the DataFrame from part B as a real .xlsx\nworkbook and reads it back from a named sheet.\n\nKEY POINTS\n- sheet_name='Student Details' names the worksheet tab\n- read_excel needs the same sheet_name to find it\n- index=False keeps row numbers out of the sheet\n- an xlsx file is a zip archive of XML, not plain text\n\nWATCH OUT\n- xlsx needs a real engine behind it. This lab\n  supplies one in the browser - see the README for the\n  exact limits\n- Sections run in order: B creates df3, C needs it",
        "outputImage": ""
      }
    ]
  },
  {
    "id": 2,
    "name": "Web Data, APIs and SQL Integration",
    "tagline": "Pulling live data from a REST API and working with a SQLite database.",
    "previewVideo": "assets/videos/exp2-preview.mp4",
    "youtubeVideo": "",
    "youtubeLink": "",
    "githubLink": "",
    "summary": "This experiment covers the two common ways real data reaches a Data Science workflow. Part A uses the `requests` library to call the public GitHub REST API for the pandas repository, prints the HTTP status code to confirm the request succeeded, and parses the returned JSON payload into a pandas DataFrame so the response can be inspected like any other table. Part B moves to local storage: a SQLite database file is created with `sqlite3.connect()`, a table is defined and populated, rows are inserted, queried with `SELECT` and updated, and the results are finally loaded back into a pandas DataFrame for analysis. Together the two parts show the full path from a remote HTTP response and from a relational database into the pandas DataFrame that the rest of the course works with.",
    "sections": [
      {
        "id": "a",
        "letter": "A",
        "title": "Fetching live data from a REST API using Requests",
        "youtubeVideo": "",
        "video": "assets/videos/exp2-a.mp4",
        "code": "import requests\nimport pandas as pd\n\nurl = \"https://api.github.com/repos/pandas-dev/pandas/issues\"\nresponse=requests.get(url)\nprint(response.status_code)\nprint(response.text)\n\ndata = response.json()\nprint(type(data))\n\ndf = pd.DataFrame(data)\ndf.head()\n\nprint(df[[\"id\",\"url\",\"repository_url\"]].head())\nprint(df.head(5))",
        "notes": "WHAT THIS DOES\nCalls the public GitHub issues API, checks the HTTP\nstatus, then turns the returned JSON into a DataFrame.\n\nKEY POINTS\n- status_code 200 means the request succeeded\n- response.text is the raw body; .json() parses it\n- this endpoint returns a LIST of issue objects\n- pd.DataFrame(list) treats each item as one row\n- df[['id','url']] selects columns by name\n\nWATCH OUT\n- this part needs internet access; offline it fails\n- the API returns only the first page (30 items), so\n  the table is not the whole dataset\n- always check status_code before trusting .json()",
        "outputImage": ""
      },
      {
        "id": "b",
        "letter": "B",
        "title": "Creating and querying a SQLite database from Python",
        "youtubeVideo": "",
        "video": "assets/videos/exp2-b.mp4",
        "code": "import sqlite3\nimport pandas as pd\n\nconn=sqlite3.connect(\"Engineer.db\")\nprint(\"Database connected\")\n\ncurr=conn.cursor()\nprint(\"Cursor created\")\n\ncurr.execute(\"\"\"\nCREATE TABLE IF NOT EXISTS Engineers(\nid INTEGER PRIMARY KEY,\nname TEXT,\ndept TEXT,\nmarks MARKS\n)\n\"\"\")\nprint(\"Table created\")\n\ncurr.execute(\"\"\"\nINSERT INTO Engineers(id,name,dept,marks)\nVALUES(120,'shiva','CSE-DS',58)\n\"\"\")\nconn.commit()\nprint(\"Engineer inserted\")\n\ncurr.execute(\"\"\"\nINSERT INTO Engineers(id, name, dept, marks)\nVALUES(0, 'Bhuvan', 'AIML', 89)\n\"\"\")\n\nconn.commit()\n\nprint(\"Engineer inserted\")\n\ncurr.execute(\"\"\"\nINSERT INTO Engineers(id,name,dept,marks)\nVALUES(1,'surya','CSE',67)\n\"\"\")\nconn.commit()\nprint(\"Engineer inserted\")\n\ncurr.execute(\"SELECT * FROM  Engineers\")\nrows=curr.fetchall()\nprint(rows)\n\ndf=pd.DataFrame(rows,columns=[\"id\", \"name\", \"dept\", \"marks\"])\nprint(df)\n\ncurr.execute(\"\"\"\nUPDATE Engineers\nSET name='Surya'\nwhere id=2\n\"\"\")\nconn.commit()\nprint(\"Updated successfully\")\n\ndf=pd.DataFrame(rows,columns=[\"id\", \"name\", \"dept\", \"marks\"])\nprint(df)\n\ncurr.execute(\"\"\"\nDELETE FROM Engineers\nwhere id=1\n\"\"\")\nconn.commit()\nprint(\"Deleted succsessfully\")\n\ncurr.execute(\"SELECT * FROM Engineers\")\nrows=curr.fetchall()\nprint(rows)\n\ndf=pd.DataFrame(rows,columns=[\"id\", \"name\", \"dept\", \"marks\"])\nprint(df)",
        "notes": "WHAT THIS DOES\nCreates an SQLite database file, inserts three\nengineer rows, reads them back, then updates\nand deletes.\n\nKEY POINTS\n- sqlite3.connect('Engineer.db') creates the file\n- CREATE TABLE IF NOT EXISTS is safe to re-run\n- conn.commit() is required or the changes vanish\n- curr.fetchall() returns a list of tuples\n- pd.DataFrame(rows, columns=[...]) adds headings\n\nWATCH OUT\n- the UPDATE targets id=2, which was never inserted,\n  so it prints success but changes nothing\n- the DataFrame printed after UPDATE reuses the old\n  rows list, so it cannot show the update\n- never build SQL by string-formatting user input;\n  use parameter placeholders to avoid SQL injection",
        "outputImage": ""
      }
    ]
  },
  {
    "id": 3,
    "name": "Data Cleaning, Transformation and Regular Expressions",
    "tagline": "Handling missing values, encoding categories, detecting outliers and extracting text with regex.",
    "previewVideo": "assets/videos/exp3-preview.mp4",
    "youtubeVideo": "",
    "youtubeLink": "",
    "githubLink": "",
    "summary": "This experiment is about cleaning messy real-world data before analysis. Part A handles missing values: a DataFrame containing `NaN` is inspected with `isna()`, `notna()` and `sum()` to count what is missing, then the gaps are filled using `fillna()` and removed using `dropna()`, comparing the effect of each approach. Part B covers categorical encoding, converting string columns such as gender or department into numeric form with `map()` and `replace()` so they can be used by machine-learning models. Part C detects outliers in a small marks dataset using the interquartile range, computing `Q1` and `Q3` and filtering rows that fall outside the `1.5 x IQR` fences. Part D uses regular expressions, applying `re.findall()` to pull phone numbers and email addresses out of free text and `re.sub()` to clean and replace patterns. Each part ends with a short quick-reference table of the functions used.",
    "sections": [
      {
        "id": "a",
        "letter": "A",
        "title": "Finding and handling missing values",
        "youtubeVideo": "",
        "video": "assets/videos/exp3-a.mp4",
        "code": "import numpy as np\nimport pandas as pd\n\ndata={\n    'A':[1, 2, np.nan],\n    'B':[4, np.nan, np.nan]\n}\ndf=pd.DataFrame(data)\nprint(df)\n\nprint(df.isna())\n\ndata_clean=df.dropna()\nprint(data_clean)\n\ndata_filled = df.fillna(0)\nprint(data_filled)\n\nimport numpy as np\nimport pandas as pd\ndata={\n    \"A\":[1,5,np.nan,7,8],\n    \"B\":[9,np.nan,np.nan,4,3]\n}\ndf=pd.DataFrame(data)\nprint(df)\nprint(\"Finding missing values:\")\nprint(df.isna())\nprint(\"Remove missing rows:\")\nprint(df.dropna())\nprint(\"Replace missing values with 0:\")\nprint(df.fillna(0))",
        "notes": "WHAT THIS DOES\nCreates a table with holes in it, then finds and\nhandles those holes in three different ways.\n\nKEY POINTS\n- np.nan means 'not a number'; pandas shows it NaN\n- df.isna() returns True wherever a value is missing\n- dropna() removes any row containing a missing value\n- fillna(0) puts a value in the hole instead\n- a column becomes float dtype once NaN appears\n\nWATCH OUT\n- dropna() is harsh: one missing value deletes the\n  whole row\n- fillna(0) invents data. Prefer the mean or median,\n  or leave it missing, unless 0 is truly meaningful",
        "outputImage": ""
      },
      {
        "id": "b",
        "letter": "B",
        "title": "Data transformation and categorical encoding",
        "youtubeVideo": "",
        "video": "assets/videos/exp3-b.mp4",
        "code": "import pandas as pd\n\ndata={\n    \"Gender\":[\"male\",\"female\",\"female\",\"male\",\"female\",\"male\"]\n}\ndf=pd.DataFrame(data)\nprint(df)\n\ndf[\"Gender\"]=df[\"Gender\"].map({\n    \"male\":1,\n    \"female\":0\n})\nprint(df) # map() or replace\n\ndf[\"Gender\"]=df[\"Gender\"].replace({\n    \"male\":1,\n    \"female\":0\n})\nprint(df)\n\nimport pandas as pd\ndata={\n    \"Gender\":[\"female\",\"male\",\"male\",\"female\",\"male\"]\n}\ndf=pd.DataFrame(data)\nprint(df)\nprint(\"Replace with values:\")\ndf[\"Gender\"]=df[\"Gender\"].map({\n    \"male\":1,\n    \"female\":0\n})\nprint(df)",
        "notes": "WHAT THIS DOES\nTurns a text column into numbers so a model can use\nit, showing map() and replace() side by side.\n\nKEY POINTS\n- map() takes a dict and converts matching values\n- replace() does the same job with different syntax\n- values absent from the dict become NaN with map()\n- the result is int64, which models can consume\n- the order you map values in is the order they mean\n\nWATCH OUT\n- map() and replace() are NOT equivalent - map()\n  silently returns NaN for anything not in the dict\n- this part applies the mapping twice, so the second\n  block re-creates the DataFrame before remapping\n- a 0/1 encoding is a label, not a ranking",
        "outputImage": ""
      },
      {
        "id": "c",
        "letter": "C",
        "title": "Outlier detection using the IQR method",
        "youtubeVideo": "",
        "video": "assets/videos/exp3-c.mp4",
        "code": "import numpy as np\nimport pandas as pd\n\ndata={\n    \"Marks\":[10,32,43,64,23]\n}\ndf=pd.DataFrame(data)\nprint(df)\n\nQ1=df[\"Marks\"].quantile(0.25)\nQ3=df[\"Marks\"].quantile(0.75)\nIDR=Q3-Q1\nprint(IDR)\n\nlower=Q1-1.5*IDR\nupper=Q3+1.5*IDR\nprint(lower)\nprint(upper)\n\noutliers = df[(df[\"Marks\"]>lower) | (df[\"Marks\"]<upper)]\nprint(outliers)\n\nimport pandas as pd\ndata={\n    \"Marks\":[45, 54, 74, 82, 89, 200]\n}\ndf=pd.DataFrame(data)\nprint(df)\nQ1=df[\"Marks\"].quantile(0.25)\nQ3=df[\"Marks\"].quantile(0.75)\nprint(Q1)\nprint(Q3)\nIDR=Q3-Q1\nprint(\"IDR: \",IDR)\nlower=Q1-1.5*IDR\nupper=Q3+1.5*IDR\nprint(\"Lower: \",lower)\nprint(\"Upper: \",upper)\noutliers = df[\n    (df[\"Marks\"] < lower) |\n    (df[\"Marks\"] > upper)\n]\nprint(\"Outliers:\")\nprint(outliers)",
        "notes": "WHAT THIS DOES\nFinds outliers with the interquartile range rule:\nanything outside Q1 - 1.5*IQR to Q3 + 1.5*IQR.\n\nKEY POINTS\n- Q1 and Q3 are the 25th and 75th percentiles\n- IQR = Q3 - Q1, the spread of the middle half\n- the fences sit 1.5 * IQR beyond each quartile\n- a 200 among values ending at 89 is caught as an\n  outlier\n- combine masks with (& ...) or (| ...) to filter\n\nWATCH OUT\n- the first block of this part has the comparison\n  reversed: it keeps values >lower OR <upper, which\n  matches nearly every row. The second block uses the\n  correct  <lower OR >upper  form.\n- the variable is named IDR; the usual name is IQR",
        "outputImage": ""
      },
      {
        "id": "d",
        "letter": "D",
        "title": "Extracting text patterns with regular expressions",
        "youtubeVideo": "",
        "video": "assets/videos/exp3-d.mp4",
        "code": "import re\n\ntext=\"My phone number is 8919952311\"\nprint(text)\n\nphone_number=re.findall(r\"\\d{10}\",text)\nprint(phone_number)\n\ntext=\"My email is surivishivakumar@gmail.com\"\nprint(text)\n\nemail=re.findall(r\"[\\w.-]+@[\\w.-]+\\.\\w+\",text)\nprint(email)\n\ntext= \"Emails are surivishivakumar@gmail.com and 24102A030120@mbu.asia\"\nprint(text)\n\nemails=re.findall(r\"[\\w.-]+@[\\w.-]+\\.\\w+\",text)\nprint(emails)\n\ntext=\"My phone number is 8919952311\"\nSearch=re.search(r\"\\d{10}\",text)\nprint(Search)\nprint()\nprint(Search.group())\n\ntext=\"My phone number is 8919952311\"\nStarting_number=re.match(r\"\\d{10}\",text)\nprint(Starting_number)\n\ntext=\"apple banana mango watermelon\"\nresult=re.split(r\" \",text)\nprint(result)\n\ntext = \"My phone number is 8919952311\"\nresult = re.sub(r\"\\d{10}\", \"XXXXXXXXXX\", text)\nprint(result)\n\nimport re\ntext=\"->My number is 8919952311\"\nprint(text)\nphone=re.findall(r\"\\d{10}\",text)\nprint(phone)\ntext=\"->My email is surivishivakumar@gmail.com\"\nprint(text)\nemail=re.findall(r\"[\\w.-]+@[\\w.-]+\\.\\w+\",text)\nprint(email)\ntext=\"->My emails are surivishivakumar@gmail.com and 24102A030120@mbu.asia\"\nprint(text)\nemails=re.findall(r\"[\\w.-]+@[\\w.-]+\\.\\w+\",text)\nprint(emails)\ntext=\"->My roll number is 120\"\nprint(text)\nSearch=re.search(r\"\\d{3}\",text)\nprint(Search)\nprint(Search.group())\ntext=\"->apple banana mango\"\nprint(text)\nresult=re.split(\" \",text)\nprint(result)\ntext = \"->My phone number is 8919952311\"\nprint(text)\nresult = re.sub(r\"\\d{10}\", \"XXXXXXXXXX\", text)\nprint(result)",
        "notes": "WHAT THIS DOES\nPulls structured values out of raw text: phone\nnumbers, email addresses and roll numbers.\n\nKEY POINTS\n- findall() returns every match as a list\n- search() returns the FIRST match as an object\n- match() is anchored to the start of the string\n- split() breaks text apart on a pattern\n- sub() replaces matches, like global find/replace\n- r'...' raw strings keep backslashes literal\n\nWATCH OUT\n- re.match on 'My phone number is 8919952311' prints\n  None, and correctly so: the digits are not at\n  position 0\n- \\d{10} means exactly ten digits; \\d+ means one or\n  more\n- an unescaped dot (.) matches ANY character",
        "outputImage": ""
      }
    ]
  },
  {
    "id": 4,
    "name": "MultiIndex, Reshaping and Combining DataFrames",
    "tagline": "Hierarchical indexes, stack/unstack reshaping and merging or combining datasets.",
    "previewVideo": "assets/videos/exp4-preview.mp4",
    "youtubeVideo": "",
    "youtubeLink": "",
    "githubLink": "",
    "summary": "This experiment covers the pandas operations used when a dataset is more complex than a flat table. Part A builds a hierarchical index with `set_index()` using two key columns, selects values with `xs()`, and reads a single cross-section with `xs(level=...)`. Part B reshapes data between wide and long layouts with `stack()` and `unstack()`, demonstrating how a column becomes a row index and back again. Part C combines datasets: `pd.merge()` performs a join on a shared key with inner, outer and left variants, and `combine_first()` fills gaps in one frame from another. These three operations are the foundation for anything involving grouped or panel-style data in pandas.",
    "sections": [
      {
        "id": "a",
        "letter": "A",
        "title": "Building and querying a MultiIndex",
        "youtubeVideo": "",
        "video": "assets/videos/exp4-a.mp4",
        "code": "import pandas as pd\n\ndata={\n    \"Name\":[\"shiva\",\"kanishka\",\"surya\",\"kushwanth\"],\n    \"Marks\":[82,92,89,96]\n}\ndf=pd.DataFrame(data)\nprint(df)\n\ndf=pd.DataFrame(\n    {\n       \"Marks\":[82,92,89,96]\n    },\n    index=[\n        [\"CSE-DS\",\"CSE-DS\",\"CSE\",\"CSE-DS\"],\n        [\"shiva\",\"kanishka\",\"surya\",\"kushwanth\"]\n    ]\n)\nprint(df)\n\ndf.index.names = [\"Department\", \"Name\"]\nprint(df)\n\nprint(df.loc[\"CSE-DS\",\"Marks\"])\n\ndf.loc[(\"CSE-DS\", \"shiva\")]\n\nprint(df.loc[\"CSE-DS\"])\n\nprint(df.loc[\"CSE\"])\n\nprint(df[\"Marks\"])\n\ndf=df.reset_index()\nprint(df)\n\n# Important ones:\n# MultiIndex        → Multiple index levels → DataFrame\n# index.names       → Give names to index levels\n# loc[]             → Access data using index labels\n# reset_index()     → Index → normal columns\n\nimport pandas as pd\ndata={\n    \"Name\":[\"Shiva\",\"kanishka\",\"surya\",\"kushwanth\"],\n    \"Marks\":[82,92,89,96]\n}\nprint(df)\ndf=pd.DataFrame(\n    {\n       \"Marks\":[82,92,89,96]\n    },\n    index=[\n        [\"CSE-DS\",\"CSE-DS\",\"CSE\",\"CSE-DS\"],\n        [\"shiva\",\"kanishka\",\"surya\",\"kushwanth\"]\n    ]\n)\nprint(\"Multi index---------------------------:\")\nprint(df)\ndf.index.names=[\"Department\",\"Name\"]\nprint(\"Giving names to index levels----------: \")\nprint(df)\nprint(\"Students Name and marks---------------:\")\nprint(df.loc[\"CSE-DS\",\"Marks\"])\nprint(\"CSE-DS students-----------------------:\")\nprint(df.loc[\"CSE-DS\"])\nprint(\"CSE students--------------------------:\")\nprint(df.loc[\"CSE\"])\nprint(\"Index → normal columns----------------:\")\ndf=df.reset_index()\nprint(df)",
        "notes": "WHAT THIS DOES\nBuilds a two-level row index (Department, Name), names\neach level, then selects rows using .loc.\n\nKEY POINTS\n- index=[[...],[...]] creates two index levels\n- index.names = [...] labels each level\n- df.loc['CSE-DS'] returns that whole group\n- df.loc[('CSE-DS','shiva')] picks one exact row\n- reset_index() turns the index back into columns\n\nQUICK REFERENCE\n- MultiIndex      multiple index levels on a DataFrame\n- index.names     give names to the index levels\n- loc[]           access data using index labels\n- reset_index()   index -> normal columns\n\nWATCH OUT\n- this part rebuilds df from scratch halfway through,\n  which discards the earlier rows on purpose",
        "outputImage": ""
      },
      {
        "id": "b",
        "letter": "B",
        "title": "Reshaping data with stack and unstack",
        "youtubeVideo": "",
        "video": "assets/videos/exp4-b.mp4",
        "code": "import pandas as pd\n\ndata={\n    \"DataScience\":[43,48],\n    \"Iot\":[45,41]\n}\ndf=pd.DataFrame(\n    data,\n    index=[\"shiva\",\"jaisimha\"]\n)\nprint(df)\n\nstacked=df.stack()\nprint(stacked)\n\nprint(df.unstack())\n\nprint(stacked.unstack())",
        "notes": "WHAT THIS DOES\nMoves values between the column axis and the row\naxis, and then back again.\n\nKEY POINTS\n- stack() folds the columns down into the index\n- unstack() spreads the index back out to columns\n- stack() returns a Series with a MultiIndex\n- stacked.unstack() restores the original shape\n- stack() drops NaN by default\n\nWATCH OUT\n- stack and unstack are inverses, but stack returns a\n  Series while unstack returns a DataFrame\n- stacking behaviour changed across pandas versions,\n  so results can differ between releases",
        "outputImage": ""
      },
      {
        "id": "c",
        "letter": "C",
        "title": "Merging and combining DataFrames",
        "youtubeVideo": "",
        "video": "assets/videos/exp4-c.mp4",
        "code": "import pandas as pd\n\ndata={\n    \"ID\":[1,2,3,4],\n    \"Name\":[\"Shiva\",\"Kanishka\",\"surya\",\"kushwanth\"]\n}\ndf1=pd.DataFrame(data)\ndata={\n    \"ID\":[1,2,3,5],\n    \"Marks\":[82,92,87,96]\n}\ndf2=pd.DataFrame(data)\nprint(df1)\nprint(df2)\n\ndf3=df1.merge(df2)\nprint(df3)\n\ndf3 = pd.merge(df1, df2, on=\"ID\", how=\"right\")\nprint(df3)\n\ndf3 = pd.merge(df1, df2, on=\"ID\", how=\"inner\")\nprint(df3)\n\ndf3 = pd.merge(df1, df2, on=\"ID\", how=\"left\")\nprint(df3)\n\ndf3 = pd.merge(df1, df2, on=\"ID\", how=\"outer\")\nprint(df3)\n\nprint(df3[df3[\"Marks\"] > 80])\n\ndf3[\"Marks\"] = df3[\"Marks\"].fillna(0)\nprint(df3)",
        "notes": "WHAT THIS DOES\nJoins two tables on a shared ID column using all four\njoin types, then filters and fills.\n\nKEY POINTS\n- merge() matches on common columns automatically\n- on='ID' names the join key explicitly\n- inner  keeps only IDs present in both tables\n- left   keeps every row of the left table\n- right  keeps every row of the right table\n- outer  keeps everything, padding gaps with NaN\n\nWATCH OUT\n- ID 4 exists only in df1 and ID 5 only in df2, which\n  is exactly what makes the four join types differ\n- left and outer joins introduce NaN, which quietly\n  turns an integer column into float",
        "outputImage": ""
      }
    ]
  },
  {
    "id": 5,
    "name": "Data Visualization with Matplotlib and Seaborn",
    "tagline": "A full plotting suite over the Iris dataset and custom datasets.",
    "authored": true,
    "authoredNote": "Supplied for this site only - there is no Experiment 5 file in the submitted lab record. The other four experiments are converted from the student's own notebooks.",
    "previewVideo": "assets/videos/exp5-preview.mp4",
    "youtubeVideo": "",
    "youtubeLink": "",
    "githubLink": "",
    "sourcePath": "Exp5",
    "sourceFiles": [
      "exp5a.ipynb"
    ],
    "summary": "This is the largest and most visual experiment, covering the plotting workflow with Matplotlib and Seaborn. It opens with the Iris dataset loaded directly from a remote CSV, followed by `head()`, `info()` and `describe()` to profile it. Five core chart types are then produced: a Matplotlib line plot of sepal and petal length, a Seaborn scatter plot coloured by species, a histogram with a kernel density overlay, a box plot comparing petal length across species, and a Seaborn pair plot of the full feature matrix. A second figure uses `plt.subplots()` to build a two-row annotated layout of monthly sales and expenses and exports it to PNG at 300 DPI. The remaining sections cover grouped and stacked bar plots built directly from a DataFrame with `df.plot()`, a histogram and filled KDE density plot of marks, a scatter plot of study hours against marks with the Pearson correlation coefficient printed, and a box plot of marks grouped by department.",
    "sections": [
      {
        "id": "a",
        "letter": "A",
        "title": "Exploring the Iris dataset with five plot types",
        "youtubeVideo": "",
        "video": "assets/videos/exp5-a.mp4",
        "code": "import pandas as pd\nimport matplotlib.pyplot as plt\nimport seaborn as sns\n# Load online dataset\nurl = \"https://raw.githubusercontent.com/mwaskom/seaborn-data/master/iris.csv\"\ndf = pd.read_csv(url)\n# Display first five records\nprint(\"First Five Records:\")\nprint(df.head())\n# Display dataset information\nprint(\"\\nDataset Information:\")\nprint(df.info())\n# Display statistical summary\nprint(\"\\nStatistical Summary:\")\nprint(df.describe())\n# ---------------------------------------------------\n# 1. Matplotlib-Line Plot\n# ---------------------------------------------------\nplt.figure(figsize=(8,5))\nplt.plot(df.index,df[\"sepal_length\"],label=\"Sepal Length\")\nplt.plot(df.index,df[\"petal_length\"],label=\"Petal Length\")\nplt.xlabel(\"Sample Index\")\nplt.ylabel(\"Length\")\nplt.title(\"Sepal Length and Petal Length\")\nplt.legend()\nplt.grid()\nplt.show()\n# ---------------------------------------------------\n# 2. Seaborn-Scatter Plot\n# ---------------------------------------------------\nplt.figure(figsize=(8,5))\nsns.scatterplot(\n    data=df,\n    x=\"sepal_length\",\n    y=\"petal_length\",\n    hue=\"species\"\n)\nplt.title(\"Sepal Length vs Petal Length\")\nplt.xlabel(\"Sepal Length\")\nplt.ylabel(\"Petal Length\")\nplt.show()\n# ---------------------------------------------------\n# 3. Seaborn-Histogram\n# ---------------------------------------------------\nplt.figure(figsize=(8, 5))\nsns.histplot(\n    data=df,\n    x=\"sepal_length\",\n    hue=\"species\",\n    kde=True\n)\nplt.title(\"Distribution of Sepal Length\")\nplt.xlabel(\"Sepal Length\")\nplt.ylabel(\"Frequency\")\nplt.show()\n# ---------------------------------------------------\n# 4. Seaborn-Box Plot\n# ---------------------------------------------------\nplt.figure(figsize=(8, 5))\nsns.boxplot(\n    data=df,\n    x=\"species\",\n    y=\"petal_length\"\n)\nplt.title(\"Petal Length by Species\")\nplt.xlabel(\"Species\")\nplt.ylabel(\"Petal Length\")\nplt.show()\n# ---------------------------------------------------\n# 5. Seaborn-Pair Plot\n# ---------------------------------------------------\nsns.pairplot(\n    df,\n    hue=\"species\"\n)\nplt.show()",
        "outputImage": "",
        "notes": "WHAT THIS DOES\nLoads the Iris dataset from the web, inspects it with\nhead/info/describe, then draws five plot types.\n\nKEY POINTS\n- read_csv(url) reads straight from a web address\n- info() shows dtypes and counts of missing values\n- describe() gives count/mean/std/min/quartiles/max\n- plot() draws directly from the DataFrame\n- scatterplot/histplot/boxplot/pairplot take data=\n- hue='species' colours the marks by species\n\nWATCH OUT\n- this part needs internet access for the CSV\n- pairplot() draws every numeric pair, so it gets\n  slow on wide dataframes\n- histplot(kde=True) overlays a smoothed density curve"
      },
      {
        "id": "b",
        "letter": "B",
        "title": "Subplots and an annotated multi-panel figure",
        "youtubeVideo": "",
        "video": "assets/videos/exp5-b.mp4",
        "code": "import matplotlib.pyplot as plt\nmonths=[\"Jan\",\"Feb\",\"Mar\",\"Apr\",\"May\",\"Jun\"]\nsales=[120,150,180,160,220,250]\nexpenses=[80,100,120,110,140,160]\nfig,ax=plt.subplots(2,1,figsize=(10,8))\nax[0].plot(months,sales,marker=\"o\",linewidth=2,label=\"Sales\")\nax[0].set_title(\"Monthly Sales\")\nax[0].set_xlabel(\"Month\")\nax[0].set_ylabel(\"Sales\")\nax[0].set_xticks(range(len(months)))\nax[0].set_xticklabels(months)\nax[0].annotate(\"Highest Sales\",xy=(5,250),xytext=(3.5,270),arrowprops=dict(arrowstyle=\"->\"))\nax[0].legend()\nax[0].grid(True)\nax[1].plot(months,expenses,marker=\"s\",linewidth=2,label=\"Expenses\")\nax[1].set_title(\"Monthly Expenses\")\nax[1].set_xlabel(\"Month\")\nax[1].set_ylabel(\"Expenses\")\nax[1].set_xticks(range(len(months)))\nax[1].set_xticklabels(months)\nax[1].annotate(\"Highest Expense\",xy=(5,160),xytext=(3.5,180),arrowprops=dict(arrowstyle=\"->\"))\nax[1].legend()\nax[1].grid(True)\nfig.suptitle(\"Monthly Sales and Expenses Analysis\",fontsize=16)\nplt.tight_layout()\nplt.savefig(\"monthly_sales_expenses.png\",dpi=300,bbox_inches=\"tight\")\nplt.show()",
        "outputImage": "assets/img/monthly-sales-expenses.png",
        "notes": "WHAT THIS DOES\nBuilds two stacked plots on one figure, labels the peak\nof each with an arrow, then saves a PNG.\n\nKEY POINTS\n- plt.subplots(2,1) returns a figure and an axes array\n- ax[0] and ax[1] are the top and bottom plots\n- set_xticks + set_xticklabels name the month axis\n- annotate() puts text at xytext and points at xy\n- suptitle() titles the whole figure, not one plot\n- tight_layout() stops labels being clipped\n- savefig(..., dpi=300) writes a print-quality file\n\nWATCH OUT\n- savefig() in this browser lab writes to the in-page\n  file system; in a normal Python run it writes to disk"
      },
      {
        "id": "bi",
        "letter": "B(i)",
        "title": "Grouped bar plot of student marks",
        "youtubeVideo": "",
        "video": "assets/videos/exp5-bi.mp4",
        "code": "import pandas as pd\nimport matplotlib.pyplot as plt\ndata={\n'Python':[85,90,78,88],\n'Java':[75,82,80,85],\n'C++':[80,76,85,90]\n}\ndf=pd.DataFrame(data,index=['Student1','Student2','Student3','Student4'])\nprint(\"DataFrame:\")\nprint(df)\ndf.plot(kind='bar',figsize=(8,5))\nplt.title(\"Student Marks in Different Programming Languages\")\nplt.xlabel(\"Students\")\nplt.ylabel(\"Marks\")\nplt.xticks(rotation=0)\nplt.legend(title=\"Subjects\")\nplt.tight_layout()\nplt.show()",
        "outputImage": "",
        "notes": "WHAT THIS DOES\nTurns a DataFrame of student marks into a grouped\n(clustered) bar chart.\n\nKEY POINTS\n- each DataFrame column becomes a bar group\n- the index supplies the x axis labels\n- kind='bar' selects vertical bars\n- legend(title='Subjects') names the colour key\n- tight_layout() keeps long labels inside the figure\n\nWATCH OUT\n- xticks(rotation=0) keeps labels horizontal; drop it\n  if they get crowded\n- this compares subjects per student - swap the axes\n  to compare students per subject instead"
      },
      {
        "id": "bii",
        "letter": "B(ii)",
        "title": "Stacked bar plot of student marks",
        "youtubeVideo": "",
        "video": "assets/videos/exp5-bii.mp4",
        "code": "import pandas as pd\nimport matplotlib.pyplot as plt\ndata={\n'Python':[85,90,78,88],\n'Java':[75,82,80,85],\n'C++':[80,76,85,90]\n}\ndf=pd.DataFrame(data,index=['Student1','Student2','Student3','Student4'])\nprint(\"DataFrame:\")\nprint(df)\ndf.plot(kind='bar',stacked=True,figsize=(8,5))\nplt.title(\"Stacked Bar Plot of Student Marks\")\nplt.xlabel(\"Students\")\nplt.ylabel(\"Total Marks\")\nplt.xticks(rotation=0)\nplt.legend(title=\"Subjects\")\nplt.tight_layout()\nplt.show()",
        "outputImage": "",
        "notes": "WHAT THIS DOES\nThe same data as the previous part, but the bars are\nstacked so each student shows one total height.\n\nKEY POINTS\n- stacked=True stacks the columns on each bar\n- the bar height becomes the sum of the subjects\n- useful for part-to-whole comparison\n- unlike grouped bars, one series hides another\n\nWATCH OUT\n- only the bottom segment shares a common baseline,\n  so comparing the upper segments is unreliable\n- use grouped bars when the values must be compared"
      },
      {
        "id": "c",
        "letter": "C",
        "title": "Histogram and kernel density plot",
        "youtubeVideo": "",
        "video": "assets/videos/exp5-c.mp4",
        "code": "import pandas as pd\nimport matplotlib.pyplot as plt\nimport seaborn as sns\ndata=[45,50,52,55,58,60,62,65,68,70,72,75,78,80,82,85,88,90,92,95]\ndf=pd.DataFrame({'Marks':data})\nprint(\"Observed Data:\")\nprint(df)\nplt.figure(figsize=(8,5))\nsns.histplot(df['Marks'],bins=6,kde=False)\nplt.title(\"Histogram of Marks\")\nplt.xlabel(\"Marks\")\nplt.ylabel(\"Frequency\")\nplt.tight_layout()\nplt.show()\nplt.figure(figsize=(8,5))\nsns.kdeplot(df['Marks'],fill=True)\nplt.title(\"Density Plot of Marks\")\nplt.xlabel(\"Marks\")\nplt.ylabel(\"Density\")\nplt.tight_layout()\nplt.show()",
        "outputImage": "",
        "notes": "WHAT THIS DOES\nPlots the distribution of one column as a histogram,\nthen as a smoothed density curve.\n\nKEY POINTS\n- histplot(x=...) bins a single numeric column\n- bins=6 sets how many bars are drawn\n- kde=True overlays the density estimate\n- kdeplot(fill=True) shades under the curve\n- bars count observations; the curve is smoothed\n\nWATCH OUT\n- the bin count changes the shape you see, so check\n  more than one bin width before concluding anything\n- a density estimate never runs on a column that still\n  holds NaN - drop or fill those first"
      },
      {
        "id": "d",
        "letter": "D",
        "title": "Scatter plot and correlation coefficient",
        "youtubeVideo": "",
        "video": "assets/videos/exp5-d.mp4",
        "code": "import pandas as pd\nimport matplotlib.pyplot as plt\nstudy_hours=[1,2,3,4,5,6,7,8,9,10]\nmarks=[45,50,55,60,65,70,72,80,85,90]\ndf=pd.DataFrame({'Study_Hours':study_hours,'Marks':marks})\nprint(\"Data:\")\nprint(df)\nplt.figure(figsize=(8,5))\nplt.scatter(df['Study_Hours'],df['Marks'])\nplt.title(\"Relationship Between Study Hours and Marks\")\nplt.xlabel(\"Study Hours\")\nplt.ylabel(\"Marks\")\nplt.grid(True)\nplt.tight_layout()\nplt.show()\ncorrelation=df['Study_Hours'].corr(df['Marks'])\nprint(\"\\nCorrelation Coefficient:\",round(correlation,2))",
        "outputImage": "",
        "notes": "WHAT THIS DOES\nPlots marks against study hours, then measures how\nstrongly the two move together.\n\nKEY POINTS\n- scatter(x, y) needs one value per point\n- corr() returns Pearson's r, between -1 and 1\n- round(r, 2) trims the printed value to 2 decimals\n- a positive r means both rise together\n- an r near 0 means no linear relationship\n\nWATCH OUT\n- correlation is not causation\n- r only measures LINEAR relationships; a curved\n  pattern can still score near zero\n- this data is almost perfectly linear, so the result\n  sits near 1 - real data rarely behaves so neatly"
      },
      {
        "id": "e",
        "letter": "E",
        "title": "Box plot of marks by department",
        "youtubeVideo": "",
        "video": "assets/videos/exp5-e.mp4",
        "code": "import pandas as pd\nimport matplotlib.pyplot as plt\nimport seaborn as sns\ndata={\n'Department':['CSE','CSE','CSE','CSE','CSE','ECE','ECE','ECE','ECE','ECE','EEE','EEE','EEE','EEE','EEE'],\n'Marks':[78,85,90,72,88,65,70,82,75,80,60,68,72,76,85]\n}\ndf=pd.DataFrame(data)\nprint(\"Data:\")\nprint(df)\nplt.figure(figsize=(8,5))\nsns.boxplot(x='Department',y='Marks',data=df)\nplt.title(\"Marks Distribution by Department\")\nplt.xlabel(\"Department\")\nplt.ylabel(\"Marks\")\nplt.grid(axis='y',linestyle='--',alpha=0.5)\nplt.tight_layout()\nplt.show()",
        "outputImage": "",
        "notes": "WHAT THIS DOES\nCompares the spread of marks across three departments\nusing a box plot.\n\nKEY POINTS\n- boxplot(x=..., y=..., data=...) groups by x\n- the box spans the middle 50% (Q1 to Q3)\n- the line inside the box is the median\n- whiskers reach the usual 1.5*IQR limits\n- points beyond the whiskers are drawn as outliers\n\nWATCH OUT\n- the box shows neither the mean nor the sample size\n- with only five rows per department the quartiles are\n  rough, so treat the shape as indicative"
      }
    ]
  },
  {
    "id": 6,
    "name": "Time Series, Date Ranges and Resampling",
    "tagline": "Datetime indexes, time zones, calendar periods and resampling with pandas.",
    "previewVideo": "",
    "youtubeVideo": "",
    "youtubeLink": "",
    "videoSearchQuery": "pandas time series to_datetime date_range timezone resample tutorial",
    "githubLink": "",
    "sourcePath": "Exp6",
    "sourceFiles": [
      "Exp6.ipynb"
    ],
    "summary": "Part A builds a pandas time series by indexing temperatures with pd.to_datetime() and then generates a DatetimeIndex with pd.date_range(), showing how a list of text dates becomes the axis every later operation works on. Part B moves into time zones: a range created with tz='Asia/Kolkata', the part A index localized with tz_localize() and then converted to America/New_York with tz_convert(), demonstrating that the instant stays fixed while the wall-clock time shifts. Part C turns to calendar Periods - adding and subtracting whole months from a monthly period, building a period_range, converting a monthly Period and PeriodIndex to daily frequency with asfreq(), and stamping Series and DataFrame rows into months with to_period(). Part D changes frequency with resample(): a 3-hourly mean and a 4-hourly sum as downsampling, then 30-minute upsampling shown twice, once leaving the new slots as NaN with asfreq() and once carrying the last value forward with ffill().",
    "sections": [
      {
        "id": "a",
        "letter": "A",
        "title": "Creating a time series and generating date ranges",
        "youtubeVideo": "",
        "video": "",
        "code": "import pandas as pd\n\ndates = pd.to_datetime([\n    '2001-08-03',\n    '2007-07-02',\n    '2008-03-08',\n    '2016-04-03',\n    '2015-06-02'\n])\ntemperature = [30, 40, 27, 30, 23]\ntime_series = pd.Series(\n    temperature,\n    index=dates\n)\nprint(\"Time Series:\")\nprint(time_series)\n\ndate_index = pd.date_range(\n    start='2027-08-03',\n    periods=7,\n    freq='D'\n)\nprint(\"Generated DatetimeIndex:\")\nprint(date_index)",
        "outputImage": "",
        "notes": "WHAT THIS DOES\nBuilds a pandas Series of temperatures indexed by real\ndates, then generates a fresh DatetimeIndex with date_range.\n\nKEY POINTS\n- pd.to_datetime(list) turns text dates into Timestamps\n- a Series with a DatetimeIndex is a time series\n- pd.date_range(start, periods, freq) builds an index\n- freq='D' means one stamp per day\n- the date index is the axis every later part works on\n\nWATCH OUT\n- frequency codes are case sensitive: 'D' day, 'h' hour,\n  'M' month-end, 'MS' month-start\n- to_datetime guesses the format; pass format= or\n  dayfirst= when the input is ambiguous"
      },
      {
        "id": "b",
        "letter": "B",
        "title": "Time zones: localizing and converting timestamps",
        "youtubeVideo": "",
        "video": "",
        "code": "india_dates = pd.date_range(\n    start='2007-08-03 09:00',\n    periods=3,\n    freq='h',\n    tz='Asia/Kolkata'\n)\nprint(\"1. Date Range with Asia/Kolkata Time Zone:\")\nprint(india_dates)\n\nlocalized_dates = dates.tz_localize('Asia/Kolkata')\n\nprint(\"\\n3. After Localizing to Asia/Kolkata:\")\nprint(localized_dates)\n\nnew_york_dates = localized_dates.tz_convert(\n    'America/New_York'\n)\n\nprint(\"\\n4. Converted to America/New_York:\")\nprint(new_york_dates)",
        "outputImage": "",
        "notes": "WHAT THIS DOES\nMakes a time-zone-aware date range, localizes the part A\nindex to Asia/Kolkata, then converts it to New York time.\n\nKEY POINTS\n- tz='Asia/Kolkata' sets the zone when the range is created\n- tz_localize() attaches a zone to naive timestamps\n- tz_convert() shifts an already-aware index to another zone\n- the instant is preserved; only the wall clock changes\n- India is UTC+5:30, New York is UTC-5 or UTC-4\n\nWATCH OUT\n- tz_localize fails on an index that is already tz-aware;\n  use tz_convert there instead\n- this part reuses dates from part A, so run the parts in order"
      },
      {
        "id": "c",
        "letter": "C",
        "title": "Periods, period ranges and frequency conversion",
        "youtubeVideo": "",
        "video": "",
        "code": "p = pd.Period('2007-08', freq='M')\nprint(\"Original Period:\")\nprint(p)\nprint(\"\\nAfter adding 2:\")\nprint(p + 2)\nprint(\"\\nAfter adding 5:\")\nprint(p + 5)\nprint(\"\\nAfter subtracting 1:\")\nprint(p - 1)\nprint(\"\\nAfter subtracting 3:\")\nprint(p - 3)\nperiods = pd.period_range(\n    start='2026-01',\n    periods=6,\n    freq='M'\n)\nprint(\"\\nRange of Periods:\")\nprint(periods)\n\np = pd.Period('2007-08', freq='M')\nprint(\"Original Period:\")\nprint(p)\ndaily_start = p.asfreq('D', how='start')\nprint(\"\\nMonthly Period converted to Daily (Start):\")\nprint(daily_start)\ndaily_end = p.asfreq('D', how='end')\nprint(\"\\nMonthly Period converted to Daily (End):\")\nprint(daily_end)\nperiod_index = pd.period_range(\n    start='2007-08',\n    periods=3,\n    freq='M'\n)\nprint(\"\\nOriginal PeriodIndex:\")\nprint(period_index)\ndaily_period_index = period_index.asfreq(\n    'D',\n    how='start'\n)\nprint(\"\\nPeriodIndex converted to Daily Frequency:\")\nprint(daily_period_index)\ndaily_period_index_end = period_index.asfreq(\n    'D',\n    how='end'\n)\nprint(\"\\nPeriodIndex converted to Daily Frequency (End):\")\nprint(daily_period_index_end)\n\ndates = pd.to_datetime([\n    '2007-01-8',\n    '2008-04-5',\n    '2009-06-3',\n    '2010-08-2'\n])\nsales = pd.Series(\n    [1000, 1500, 1800, 2200],\n    index=dates\n)\nprint(\"Original Series:\")\nprint(sales)\nperiod_series = sales.to_period('M')\nprint(\"\\nSeries converted to Monthly Periods:\")\nprint(period_series)\ndf = pd.DataFrame(\n    {\n        'Sales': [1000, 1500, 1800, 2200],\n        'Profit': [200, 300, 400, 500]\n    },\n    index=dates\n)\n\nprint(\"\\nOriginal DataFrame:\")\nprint(df)\nperiod_df = df.to_period('M')\nprint(\"\\nDataFrame converted to Monthly Periods:\")\nprint(period_df)",
        "outputImage": "",
        "notes": "WHAT THIS DOES\nWorks with Period objects and a PeriodIndex: arithmetic on a\nmonthly period, then converting calendar frequencies.\n\nKEY POINTS\n- pd.Period('2007-08', freq='M') is a whole month, not an instant\n- adding or subtracting an integer moves whole periods\n- pd.period_range(...) builds a range of periods\n- asfreq('D', how='start'/'end') maps a period to its first/last day\n- Series/DataFrame .to_period('M') stamps each row with its month\n\nWATCH OUT\n- a Period is a calendar span; a Timestamp is a single instant\n- asfreq on a Period needs how='start' or how='end'\n- this part rebuilds dates and sales, so run the parts in order"
      },
      {
        "id": "d",
        "letter": "D",
        "title": "Resampling, downsampling and upsampling",
        "youtubeVideo": "",
        "video": "",
        "code": "dates = pd.date_range(\n    start='2007-08-03 03:00',\n    periods=12,\n    freq='h'\n)\n\nvalues = [10, 12, 15, 14, 18, 20,\n          22, 21, 25, 28, 30, 32]\n\ntime_series = pd.Series(\n    values,\n    index=dates\n)\n\nprint(\"Original Hourly Time Series:\")\nprint(time_series)\n #2. Resampling - calculate 3-hourly mean\nresampled = time_series.resample('3h').mean()\nprint(\"\\nResampled Time Series - 3 Hour Mean:\")\nprint(resampled)\n #3. Downsampling - Hourly to 4-hourly\ndownsampled = time_series.resample('4h').sum()\nprint(\"\\nDownsampled Time Series - 4 Hour Sum:\")\nprint(downsampled)\n #4. Upsampling - Hourly to 30-minute intervals\nupsampled = time_series.resample('30min').asfreq()\nprint(\"\\nUpsampled Time Series - 30 Minute:\")\nprint(upsampled)\n# 5. Upsampling with Forward Fill\nupsampled_ffill = time_series.resample('30min').ffill()\nprint(\"\\nUpsampled Time Series using Forward Fill:\")\nprint(upsampled_ffill)",
        "outputImage": "",
        "notes": "WHAT THIS DOES\nTakes an hourly time series and changes its frequency:\n3-hourly mean, 4-hourly sum, then 30-minute upsampling with\nasfreq() and again with forward fill.\n\nKEY POINTS\n- resample('3h').mean() groups 3 hours into one averaged row\n- downsampling reduces rows; upsampling adds empty ones\n- resample('4h').sum() adds the values in each 4-hour window\n- asfreq('30min') inserts NaN where no original sample exists\n- ffill() carries the last known value forward instead of NaN\n\nWATCH OUT\n- downsampling must pick an aggregator (mean, sum, max ...)\n- upsampling introduces NaN unless you fill them\n- ffill() invents data between samples; use it only when that holds"
      }
    ]
  },
  {
    "id": 7,
    "name": "GroupBy Operations and Data Aggregation",
    "tagline": "Grouping data by one or more columns and aggregating summary statistics with pandas.",
    "previewVideo": "",
    "youtubeVideo": "",
    "youtubeLink": "",
    "videoSearchQuery": "pandas groupby aggregation multiple columns tutorial",
    "githubLink": "",
    "sourcePath": "Exp7",
    "sourceFiles": [
      "Exp7.ipynb"
    ],
    "tools": [
      "Python",
      "pandas"
    ],
    "objective": "To demonstrate pandas GroupBy operations: splitting a DataFrame by one or more columns, iterating over the resulting groups, and aggregating values with mean(), sum(), std() and agg() to produce per-group summary statistics.",
    "summary": "Part A builds a student DataFrame and groups it first by Department and then by Department together with Year, printing every group and the mean marks for each key. Part B uses groupby().aggregate() with a dictionary of functions to compute the sum, mean and standard deviation of Marks and Attendance for each department in one call. Part C applies the same GroupBy workflow to the 150-row Iris dataset loaded from a remote CSV: grouping by species, grouping by species and sepal width, producing a multi-level summary table, counting records per species and calculating average petal length, average petal width and maximum sepal length. The three parts show how a single grouping key, multiple keys and multiple aggregation functions change the shape and detail of the summary.",
    "output": "Verified against the supplied notebook and a local run of all three cells. Part A: average marks by department are CSE 86.25 and ECE 79.50; grouping by department and year gives CSE year 2 = 83.333333, CSE year 3 = 95.0, ECE year 2 = 70.0 and ECE year 3 = 82.666667. Part B: Marks sums/means are CSE 240/80.0, ECE 210/70.0 and EEE 270/90.0, with Attendance means 90.0, 80.0 and 95.0. Part C: sepal length means are setosa 5.006, versicolor 5.936 and virginica 6.588; petal length means are 1.462, 4.260 and 5.552.",
    "sections": [
      {
        "id": "a",
        "letter": "A",
        "title": "Grouping by Department and by Department + Year",
        "youtubeVideo": "",
        "video": "",
        "code": "import pandas as pd\n\ndata = {\n    'Name': ['Ravi', 'Sita', 'Arun', 'Priya', 'Kiran', 'Anil', 'Lakshmi', 'Rahul'],\n    'Department': ['CSE', 'CSE', 'ECE', 'ECE', 'CSE', 'ECE', 'CSE', 'ECE'],\n    'Year': [2, 2, 3, 3, 2, 3, 3, 2],\n    'Marks': [85, 90, 78, 88, 75, 82, 95, 70]\n}\n\ndf = pd.DataFrame(data)\n\nprint(\"Original DataFrame:\")\nprint(df)\n\nprint(\"\\n1. Group by Department:\")\n\ngroup1 = df.groupby('Department')\n\nfor name, group in group1:\n    print(\"\\nDepartment:\", name)\n    print(group)\n\nprint(\"\\nAverage Marks by Department:\")\nprint(df.groupby('Department')['Marks'].mean())\n\nprint(\"\\n2. Group by Department and Year:\")\n\ngroup2 = df.groupby(['Department', 'Year'])\n\nfor name, group in group2:\n    print(\"\\nGroup:\", name)\n    print(group)\n\nprint(\"\\nAverage Marks by Department and Year:\")\nprint(df.groupby(['Department', 'Year'])['Marks'].mean())",
        "notes": "WHAT THIS DOES\nBuilds an 8-row student DataFrame, prints it, splits it\ninto groups with df.groupby('Department'), then groups\nby the pair of columns Department and Year.\n\nKEY POINTS\n- groupby('Department') creates one group per department\n- iterating over a GroupBy yields (name, group) pairs\n- groupby(['Department', 'Year']) uses a tuple as the key\n- ['Marks'].mean() aggregates one column for every group\n- CSE averages 86.25 and ECE averages 79.50\n\nEXPECTED OUTPUT (verified)\nDepartment means: CSE 86.25, ECE 79.50\nDepartment + Year means: CSE year 2 = 83.333333,\nCSE year 3 = 95.0, ECE year 2 = 70.0,\nECE year 3 = 82.666667",
        "outputImage": ""
      },
      {
        "id": "b",
        "letter": "B",
        "title": "Aggregating Marks and Attendance by Department",
        "youtubeVideo": "",
        "video": "",
        "code": "import pandas as pd\n\ndata = {\n    'Department': ['CSE', 'CSE', 'CSE', 'ECE', 'ECE', 'ECE',\n                   'EEE', 'EEE', 'EEE'],\n    'Marks': [80, 75, 85, 70, 65, 75, 90, 85, 95],\n    'Attendance': [90, 85, 95, 80, 75, 85, 95, 90, 100]\n}\n\ndf = pd.DataFrame(data)\n\nprint(\"Original DataFrame:\")\nprint(df)\n\nresult = df.groupby('Department').aggregate({\n    'Marks': ['sum', 'mean', 'std'],\n    'Attendance': ['sum', 'mean', 'std']\n})\n\nprint(\"\\nSummary Statistics:\")\nprint(result)",
        "notes": "WHAT THIS DOES\nGroups nine students by department and asks for three\nstatistics (sum, mean, std) on both Marks and Attendance\nin a single aggregate() call.\n\nKEY POINTS\n- aggregate({...}) takes a dict of column -> function list\n- the result gets two column levels: Marks/Attendance,\n  then sum/mean/std\n- CSE: Marks sum 240, mean 80.0, std 5.0\n- ECE: Marks sum 210, mean 70.0, std 5.0\n- EEE: Marks sum 270, mean 90.0, std 5.0\n\nEXPECTED OUTPUT (verified)\nAttendance means: CSE 90.0, ECE 80.0, EEE 95.0",
        "outputImage": ""
      },
      {
        "id": "c",
        "letter": "C",
        "title": "GroupBy on the Iris dataset with one and two keys",
        "youtubeVideo": "",
        "video": "",
        "code": "import pandas as pd\n\nurl = \"https://raw.githubusercontent.com/mwaskom/seaborn-data/master/iris.csv\"\ndf = pd.read_csv(url)\n\nprint(\"First 5 Records:\")\nprint(df.head())\n\nprint(\"\\nDataset Information:\")\nprint(df.info())\n\nprint(\"\\nStatistical Summary:\")\nprint(df.describe())\n\nprint(\"\\n1. GroupBy using a Single Column:\")\ngroup_single = df.groupby('species')['sepal_length'].agg(\n    ['count', 'sum', 'mean', 'std', 'min', 'max']\n)\nprint(group_single)\n\nprint(\"\\n2. GroupBy using Multiple Columns:\")\ngroup_multiple = df.groupby(\n    ['species', 'sepal_width']\n)['sepal_length'].mean()\nprint(group_multiple.head(15))\n\nprint(\"\\n3. Summary Statistics:\")\nsummary = df.groupby('species').agg({\n    'sepal_length': ['mean', 'std', 'min', 'max'],\n    'sepal_width': ['mean', 'std', 'min', 'max'],\n    'petal_length': ['mean', 'std', 'min', 'max'],\n    'petal_width': ['mean', 'std', 'min', 'max']\n})\n\nprint(summary)\n\nprint(\"\\n4. Number of Records in Each Species:\")\nprint(df['species'].value_counts())\n\nprint(\"\\nAverage Petal Length by Species:\")\nprint(df.groupby('species')['petal_length'].mean())\n\nprint(\"\\nAverage Petal Width by Species:\")\nprint(df.groupby('species')['petal_width'].mean())\n\nprint(\"\\nMaximum Sepal Length by Species:\")\nprint(df.groupby('species')['sepal_length'].max())",
        "notes": "WHAT THIS DOES\nLoads the Iris dataset from the seaborn-data CSV, profiles\nit, then applies GroupBy with one key, two keys and\nseveral aggregations.\n\nKEY POINTS\n- read_csv(url) loads the 150-row Iris dataset\n- groupby('species')['sepal_length'].agg([...]) gives\n  count, sum, mean, std, min and max\n- groupby(['species', 'sepal_width']) groups on two columns\n- agg({...}) produces a multi-level summary table\n- value_counts() counts 50 records in each species\n\nEXPECTED OUTPUT (verified)\nSepal length means: setosa 5.006, versicolor 5.936,\nvirginica 6.588\nPetal length means: setosa 1.462, versicolor 4.260,\nvirginica 5.552\nThis part downloads iris.csv from the internet when run.",
        "outputImage": ""
      }
    ]
  },
  {
    "id": 8,
    "name": "Web Scraping using Beautiful Soup",
    "tagline": "Parse review HTML, clean review text and compare sentiment and word statistics.",
    "previewVideo": "",
    "youtubeVideo": "",
    "youtubeLink": "",
    "githubLink": "",
    "objective": "Use Beautiful Soup to extract review text from HTML, then clean and analyze the extracted records. The runnable example uses an explicitly labelled HTML practice fixture; replace it with page HTML you are permitted to access for a live scrape.",
    "output": "Executed locally on the included fixture: six reviews were extracted and measured; the available lexicon fallback classified three positive and three negative. Three WordCloud panels were generated. VADER was not installed in that local environment, so the run did not use VADER.",
    "tools": ["Python", "Beautiful Soup", "Pandas", "Matplotlib", "WordCloud", "Requests"],
    "summary": "This practical demonstrates the actual HTML parsing and review-analysis workflow without depending on Amazon's changing anti-bot pages. A clearly labelled practice fixture is parsed with Beautiful Soup; the resulting DataFrame is cleaned and analyzed. VADER is used if its optional package is installed, otherwise a transparent lexicon fallback is reported. Use only HTML sources you are authorized to fetch or analyze.",
    "sections": [
      {
        "id": "a",
        "letter": "A",
        "title": "Aim",
        "content": "Practice extracting review text from HTML and analyzing the resulting text table. For live scraping, supply HTML from a source you are permitted to access."
      },
      {
        "id": "b",
        "letter": "B",
        "title": "Algorithm/Steps",
        "content": "1. Load HTML input. 2. Parse review-body elements with Beautiful Soup. 3. Clean text and build a pandas DataFrame. 4. Calculate word count, character count and average word length. 5. Apply optional VADER scoring or the clearly labelled lexicon fallback. 6. Generate word clouds for all, positive and negative reviews."
      },
      {
        "id": "c",
        "letter": "C",
        "title": "Program",
        "content": "Runnable program using a local HTML practice fixture. The included fixture is illustrative input, not Amazon data or a claim of live scraping.",
        "code": `from bs4 import BeautifulSoup
import re
import pandas as pd
import matplotlib.pyplot as plt
from wordcloud import WordCloud

# Illustrative local HTML input for repeatable parser practice, not live reviews.
review_html = """
<div><span data-hook="review-body">The camera takes excellent photos and the battery lasts all day.</span></div>
<div><span data-hook="review-body">Fast delivery, helpful support, and a very good purchase.</span></div>
<div><span data-hook="review-body">The screen is bright and the controls are easy to use.</span></div>
<div><span data-hook="review-body">The package arrived damaged and customer service was unhelpful.</span></div>
<div><span data-hook="review-body">Poor battery life; the device stopped working after one week.</span></div>
<div><span data-hook="review-body">The buttons feel cheap and the setup was frustrating.</span></div>
"""

soup = BeautifulSoup(review_html, "html.parser")
reviews = [node.get_text(" ", strip=True) for node in soup.find_all("span", attrs={"data-hook": "review-body"})]
if not reviews:
    raise ValueError("No review-body elements were found in the supplied HTML.")

df = pd.DataFrame({"review": reviews})
def clean_text(text):
    text = re.sub(r"<[^>]+>", " ", str(text))
    return re.sub(r"\\s+", " ", text).strip()
df["clean_review"] = df["review"].map(clean_text)
df["word_count"] = df["clean_review"].map(lambda text: len(text.split()))
df["character_count"] = df["clean_review"].map(len)
df["average_word_length"] = df["clean_review"].map(lambda text: round(sum(map(len, text.split())) / max(len(text.split()), 1), 2))

positive_words = {"excellent", "good", "helpful", "bright", "easy", "fast", "great", "love"}
negative_words = {"damaged", "unhelpful", "poor", "stopped", "cheap", "frustrating", "bad", "broken"}
try:
    from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
    analyzer = SentimentIntensityAnalyzer()
    df["sentiment_score"] = df["clean_review"].map(lambda text: analyzer.polarity_scores(text)["compound"])
    sentiment_method = "VADER compound score"
except ImportError:
    def lexical_score(text):
        words = set(re.findall(r"[a-z]+", text.lower()))
        return (len(words & positive_words) - len(words & negative_words)) / max(len(words), 1)
    df["sentiment_score"] = df["clean_review"].map(lexical_score)
    sentiment_method = "transparent positive/negative lexicon fallback (VADER unavailable)"
df["sentiment"] = df["sentiment_score"].map(lambda score: "positive" if score >= 0.05 else ("negative" if score <= -0.05 else "neutral"))

print("Input: labelled local HTML practice fixture")
print("Reviews extracted:", len(df))
print(df[["clean_review", "word_count", "character_count", "average_word_length", "sentiment"]].to_string(index=False))
print("Sentiment method:", sentiment_method)
print("Reviews by sentiment:")
print(df["sentiment"].value_counts().sort_index())

fig, axes = plt.subplots(1, 3, figsize=(12, 4))
groups = [("All reviews", df), ("Positive", df[df.sentiment == "positive"]), ("Negative", df[df.sentiment == "negative"])]
for axis, (title, subset) in zip(axes, groups):
    text = " ".join(subset["clean_review"].tolist())
    axis.set_title(title)
    axis.axis("off")
    if text.strip():
        axis.imshow(WordCloud(width=600, height=350, background_color="white", random_state=7).generate(text))
    else:
        axis.text(0.5, 0.5, "No reviews in this group", ha="center", va="center")
plt.tight_layout()
plt.show()
`,
        "notes": "AIM\nParse HTML review text with Beautiful Soup, clean it, calculate word and character statistics, and compare sentiment.\n\nREQUIREMENTS\nBeautiful Soup, pandas, Matplotlib and WordCloud. VADER is optional; if it is not installed, the code labels and uses a transparent lexicon fallback.\n\nINPUT\nThe embedded HTML is illustrative practice input, not live Amazon data. Replace review_html with markup from a source you are permitted to access.\n\nOUTPUT\nThe review table and counts are computed when executed; three plots are created from the actual positive and negative groups."
      },
      {
        "id": "d",
        "letter": "D",
        "title": "Output",
        "content": "Verified local run: six fixture reviews extracted, word/character/average-length statistics printed, three positive and three negative labels from the fallback, and all/positive/negative WordCloud plots generated. The local Python environment did not include VADER."
      },
      {
        "id": "e",
        "letter": "E",
        "title": "Result",
        "content": "The practical demonstrates HTML parsing and review-text analysis on its local fixture. No live Amazon scrape or VADER execution is claimed by the sample."
      }
    ],
    "references": [
      "https://www.crummy.com/software/BeautifulSoup/",
      "https://github.com/cjhutto/vaderSentiment"
    ]
  },
  {
    "id": 9,
    "name": "Case Study: Customer Personality Analysis",
    "tagline": "Explore customer income and spending profiles with scaled K-means clustering.",
    "previewVideo": "",
    "youtubeVideo": "",
    "youtubeLink": "",
    "githubLink": "",
    "objective": "Explore customer purchasing-profile data, select cluster counts with inertia and silhouette score, then fit and interpret K-means segments.",
    "output": "Executed on the included illustrative data: 24 rows; silhouette scores were 0.361, 0.427, 0.452, 0.471, 0.501, 0.444 and 0.399 for k=2..8. The five-cluster run produced cluster sizes 7, 4, 4, 3 and 6 and rendered the segmentation chart.",
    "tools": ["Python", "Pandas", "NumPy", "scikit-learn", "Matplotlib"],
    "summary": "The existing website referred to an external Mall_Customers.csv URL that currently returns 404, and marketing_campaign.csv is not present in the accessible website assets. To keep this practical runnable without a missing external input, the completed example uses a clearly labelled, compact illustrative income/spending table, scales its features, compares candidate cluster counts with inertia and silhouette score, and visualizes a five-cluster solution.",
    "sections": [
      {
        "id": "a",
        "letter": "A",
        "title": "Choose K with inertia and silhouette score",
        "video": "",
        "code": `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
from sklearn.preprocessing import StandardScaler

# Explicit illustrative classroom data; it is not presented as a real survey.
df = pd.DataFrame({
    "Annual Income (k$)": [15, 16, 17, 18, 20, 22, 25, 28, 30, 32, 35, 38, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100],
    "Spending Score (1-100)": [39, 81, 6, 77, 40, 76, 35, 61, 40, 79, 6, 94, 14, 60, 29, 55, 5, 75, 16, 83, 12, 92, 25, 70]
})
features = ["Annual Income (k$)", "Spending Score (1-100)"]
X = StandardScaler().fit_transform(df[features])
cluster_counts = list(range(2, 9))
inertias, silhouettes = [], []
for k in cluster_counts:
    model = KMeans(n_clusters=k, random_state=42, n_init=10)
    labels = model.fit_predict(X)
    inertias.append(model.inertia_)
    silhouettes.append(silhouette_score(X, labels))
print("Dataset rows:", len(df))
print("Inertia by k:", dict(zip(cluster_counts, [round(value, 2) for value in inertias])))
print("Silhouette score by k:", dict(zip(cluster_counts, [round(value, 3) for value in silhouettes])))
fig, axes = plt.subplots(1, 2, figsize=(10, 4))
axes[0].plot(cluster_counts, inertias, marker="o")
axes[0].set(title="Elbow method", xlabel="Number of clusters (k)", ylabel="Inertia")
axes[1].plot(cluster_counts, silhouettes, marker="o")
axes[1].set(title="Silhouette score", xlabel="Number of clusters (k)", ylabel="Score")
plt.tight_layout()
plt.show()
`,
        "notes": "AIM\nSelect a useful K-means cluster count using inertia (Elbow Method) and silhouette score.\n\nINPUT\nA compact illustrative customer table is included directly in the program so it runs without an unavailable external CSV. It is teaching data, not a real customer survey. Requirements: pandas, scikit-learn and Matplotlib.\n\nOUTPUT\nThe program prints inertia and silhouette scores calculated from the included rows and renders both metric curves. Interpret the elbow from the measured curve rather than treating a hard-coded value as a result."
      },
      {
        "id": "b",
        "letter": "B",
        "title": "Fit and interpret five customer segments",
        "video": "",
        "code": `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

# Explicit illustrative classroom data; it is not presented as a real survey.
df = pd.DataFrame({
    "Annual Income (k$)": [15, 16, 17, 18, 20, 22, 25, 28, 30, 32, 35, 38, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100],
    "Spending Score (1-100)": [39, 81, 6, 77, 40, 76, 35, 61, 40, 79, 6, 94, 14, 60, 29, 55, 5, 75, 16, 83, 12, 92, 25, 70]
})
features = ["Annual Income (k$)", "Spending Score (1-100)"]
X = StandardScaler().fit_transform(df[features])
model = KMeans(n_clusters=5, random_state=42, n_init=10)
df["cluster"] = model.fit_predict(X)
print("Cluster sizes:")
print(df["cluster"].value_counts().sort_index())
print("Mean original-scale features by cluster:")
print(df.groupby("cluster")[features].mean().round(2))
plt.figure(figsize=(7, 5))
for cluster_id, group in df.groupby("cluster"):
    plt.scatter(group[features[0]], group[features[1]], label="Cluster " + str(cluster_id), alpha=0.8)
plt.title("Mall customer segments (K=5)")
plt.xlabel(features[0])
plt.ylabel(features[1])
plt.legend()
plt.tight_layout()
plt.show()
`,
        "notes": "AIM\nFit the five-cluster K-means example and interpret segments using original-scale feature means.\n\nINPUT\nThe same compact illustrative customer table as Part A; no external dataset or internet access is required. Requirements: pandas, scikit-learn and Matplotlib.\n\nOUTPUT\nCluster labels are generated by fit_predict at runtime. Cluster sizes and mean income/spending values are calculated from those labels. Cluster numbers are arbitrary labels, not ordered rankings."
      }
    ]
  },
  {
    "id": 10,
    "name": "Case Study: Text Emotion Detection",
    "tagline": "Train a Naive Bayes text classifier and predict emotion labels for new messages.",
    "previewVideo": "",
    "youtubeVideo": "",
    "youtubeLink": "",
    "githubLink": "",
    "objective": "Convert labelled message examples into count vectors, train a Multinomial Naive Bayes model, and predict labels for unseen messages.",
    "output": "Executed locally: the model predicted sad 😢 for ‘I am so sad today’, happy 🙂 for ‘This is a wonderful day’, and angry 😠 for ‘I hate this frustrating delay’. These are model predictions from the small included teaching set.",
    "tools": ["Python", "scikit-learn"],
    "summary": "A self-contained classroom dataset demonstrates text vectorization and Multinomial Naive Bayes classification. Predictions are generated by fitting the model on included labelled examples; the small training set is educational and is not a production emotion model.",
    "sections": [
      {
        "id": "a",
        "letter": "A",
        "title": "Train and test a Naive Bayes emotion classifier",
        "video": "",
        "code": `from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB

training_texts = [
    "I am happy", "This is wonderful", "I love this great day",
    "I feel joyful and good", "I am angry", "This is frustrating",
    "I hate this awful delay", "I feel furious", "I feel sad",
    "This is disappointing", "I am unhappy today", "I miss my friend"
]
training_labels = [
    "happy", "happy", "happy", "happy",
    "angry", "angry", "angry", "angry",
    "sad", "sad", "sad", "sad"
]
test_messages = ["I am so sad today", "This is a wonderful day", "I hate this frustrating delay"]
emojis = {"happy": "🙂", "angry": "😠", "sad": "😢"}

vectorizer = CountVectorizer()
train_matrix = vectorizer.fit_transform(training_texts)
model = MultinomialNB()
model.fit(train_matrix, training_labels)
test_matrix = vectorizer.transform(test_messages)
predictions = model.predict(test_matrix)
for message, emotion in zip(test_messages, predictions):
    print("Message:", message)
    print("Predicted emotion:", emotion, emojis[emotion])
    print()
`,
        "notes": "AIM\nTrain a text classifier with CountVectorizer and MultinomialNB, then classify unseen messages.\n\nREQUIREMENTS\nPython with scikit-learn. The labelled training examples are included; no external dataset is required.\n\nOUTPUT\nEach displayed emotion is returned by model.predict for the supplied test messages. This small teaching dataset is not a production emotion model."
      }
    ]
  }
];;

/* -------------------------------------------------------------------------
   4. MODULES  (shown on the Modules page)
   -------------------------------------------------------------------------
   The laboratory is organised into five syllabus modules, and the five
   modules follow the same order as the `experiments` array above.
   `experiments` lists the experiment ids that belong to the module. `title`
   is the real chapter title taken from the module document, and `pdf` is its
   file under assets/pdfs/modules/ opened in the browser PDF viewer from the
   Modules page. Experiment 6 is not part of a module document, so no module
   lists it.
   ------------------------------------------------------------------------- */
var modules = [
  {
    number: 1,
    title: "Types of Data Analysis",
    pdf: "assets/pdfs/modules/module-1-types-of-data-analysis.pdf",
    description:
      "Building a DataFrame from a Python dictionary, inspecting it with head() and shape, " +
      "then persisting it three ways - CSV with to_csv(), JSON with to_json() and an Excel " +
      "workbook with to_excel() - and reading each format back to confirm the round trip.",
    experiments: [1]
  },
  {
    number: 2,
    title: "Extracting Meaning from Data",
    pdf: "assets/pdfs/modules/module-2-extracting-meaning-from-data.pdf",
    description:
      "The two ways real data reaches a workflow: calling a REST API with the requests " +
      "library and parsing the JSON payload into a DataFrame, and creating, querying and " +
      "updating a SQLite database from Python with sqlite3.",
    experiments: [2]
  },
  {
    number: 3,
    title: "Feature Selection and Decision Tree Foundations",
    pdf: "assets/pdfs/modules/module-3-feature-selection-and-decision-tree-foundations.pdf",
    description:
      "Cleaning messy data before analysis - missing values with isna(), fillna() and " +
      "dropna(), categorical encoding with map() and replace(), outlier detection with the " +
      "1.5 x IQR rule, and text extraction with regular expressions.",
    experiments: [3]
  },
  {
    number: 4,
    title: "Ensemble Learning",
    pdf: "assets/pdfs/modules/module-4-ensemble-learning.pdf",
    description:
      "Handling data that is more complex than a flat table - hierarchical MultiIndex " +
      "lookups, stack() and unstack() reshaping between wide and long layouts, and merging " +
      "or combining datasets with pd.merge() and combine_first().",
    experiments: [4]
  },
  {
    number: 5,
    title: "Dimensionality Reduction",
    pdf: "assets/pdfs/modules/module-5-dimensionality-reduction.pdf",
    description:
      "The full plotting workflow - line, scatter, histogram, KDE, box, pair, grouped and " +
      "stacked bar charts, annotated multi-panel subplots and PNG export - over the Iris " +
      "dataset and custom datasets.",
    experiments: [5]
  }
];

/* -------------------------------------------------------------------------
   5. TOOLS  (shown on the Tools page)
   -------------------------------------------------------------------------
   Only libraries, formats and runtimes that appear in the experiment code or
   in the Code Run page are listed. Each entry:
      kind          small category label shown above the name
      name          display name
      definition    one-line explanation of what the tool is
      use           what it is used for in THIS laboratory
      experiments   experiment ids that use it ([] when it belongs to Code Run)
      where         optional label for the non-experiment place it is used
      whereHref     optional link target for `where` (defaults to #/codelab)
   ------------------------------------------------------------------------- */
var tools = [
  {
    kind: "Language",
    name: "Python",
    definition: "The general-purpose programming language every experiment is written in.",
    use: "All experiment source is plain Python; the Code Run page executes it in the browser.",
    experiments: [1, 2, 3, 4, 5, 6, 7]
  },
  {
    kind: "Library",
    name: "Pandas",
    definition: "The DataFrame library for tabular data in Python.",
    use: "Creates, inspects, exports, cleans, reshapes, merges and groups the data in every experiment.",
    experiments: [1, 2, 3, 4, 5, 6, 7]
  },
  {
    kind: "Library",
    name: "NumPy",
    definition: "Numerical arrays and mathematics for Python.",
    use: "Supplies NaN for the missing-value tables and the quantile maths behind the IQR outlier fences in Experiment 3; also the Code Run starter code.",
    experiments: [3],
    where: "Code Run starter code"
  },
  {
    kind: "Library",
    name: "Requests",
    definition: "A simple HTTP client for calling web services from Python.",
    use: "Calls the public GitHub REST API, prints the HTTP status code and turns the JSON response into a DataFrame.",
    experiments: [2]
  },
  {
    kind: "Standard library",
    name: "SQLite (sqlite3)",
    definition: "A zero-configuration relational database that ships with Python.",
    use: "Connects to Engineer.db, creates the Engineers table and runs INSERT, SELECT, UPDATE and DELETE in Experiment 2 part B.",
    experiments: [2]
  },
  {
    kind: "Standard library",
    name: "Regular Expressions (re)",
    definition: "Python's pattern-matching library for searching inside text.",
    use: "findall(), search(), match(), split() and sub() pull phone numbers and email addresses out of free text in Experiment 3 part D.",
    experiments: [3]
  },
  {
    kind: "Library",
    name: "Matplotlib",
    definition: "The base 2-D plotting library for Python.",
    use: "Line plots, annotated multi-panel subplots, grouped and stacked bar charts, histograms, scatter plots and 300 DPI PNG export in Experiment 5.",
    experiments: [5]
  },
  {
    kind: "Library",
    name: "Seaborn",
    definition: "Statistical charts built on top of Matplotlib.",
    use: "Scatter plots coloured by species, histograms with a KDE overlay, box plots and pair plots over the Iris and marks datasets.",
    experiments: [5]
  },
  {
    kind: "Data formats",
    name: "CSV, JSON and Excel",
    definition: "The three flat-file formats pandas reads and writes.",
    use: "The to_csv / read_csv, to_json / read_json and to_excel / read_excel round trips demonstrated in Experiment 1.",
    experiments: [1]
  },
  {
    kind: "Notebook",
    name: "Jupyter Notebook",
    definition: "The notebook format that mixes code, output and notes in cells.",
    use: "Code Run renders DataFrame output as HTML tables the way Jupyter does, and files can be opened with a .ipynb name.",
    experiments: [],
    where: "Code Run"
  },
  {
    kind: "Runtime",
    name: "Pyodide",
    definition: "CPython compiled to WebAssembly, so Python runs entirely inside the browser.",
    use: "Powers the Code Run page, delivering pandas, NumPy, Matplotlib and Seaborn with nothing to install.",
    experiments: [],
    where: "Code Run"
  }
];

/* -------------------------------------------------------------------------
   6. RESOURCES  (learning materials used across the laboratory)
   -------------------------------------------------------------------------
   Official documentation and reliable educational sources for the tools,
   libraries and concepts covered by the experiments and Code Run page.
   ------------------------------------------------------------------------- */
var resources = [
  {
    category: "Language",
    title: "Python 3 Documentation",
    description: "The official Python language reference and tutorial.",
    url: "https://docs.python.org/3/"
  },
  {
    category: "Library",
    title: "pandas",
    description: "Official pandas documentation for DataFrame operations used throughout the laboratory.",
    url: "https://pandas.pydata.org/docs/"
  },
  {
    category: "Library",
    title: "NumPy",
    description: "Official NumPy documentation for numerical arrays and mathematics.",
    url: "https://numpy.org/doc/"
  },
  {
    category: "Visualization",
    title: "Matplotlib",
    description: "Official Matplotlib documentation for static, animated and interactive plots.",
    url: "https://matplotlib.org/stable/"
  },
  {
    category: "Visualization",
    title: "Seaborn",
    description: "Official Seaborn documentation for statistical data visualization.",
    url: "https://seaborn.pydata.org/"
  },
  {
    category: "Machine Learning",
    title: "scikit-learn",
    description: "Official scikit-learn user guide for clustering, classification and preprocessing.",
    url: "https://scikit-learn.org/stable/"
  },
  {
    category: "Database",
    title: "SQLite",
    description: "Official SQLite documentation for the database used in Experiment 2.",
    url: "https://www.sqlite.org/docs.html"
  },
  {
    category: "HTTP Client",
    title: "Requests",
    description: "Official Requests documentation for calling REST APIs from Python.",
    url: "https://requests.readthedocs.io/"
  },
  {
    category: "Parsing",
    title: "Beautiful Soup",
    description: "Official Beautiful Soup documentation for web scraping (Experiment 8).",
    url: "https://www.crummy.com/software/BeautifulSoup/bs4/doc/"
  }
];

/* -------------------------------------------------------------------------
   7. PROJECTS  (capstone / case-study projects)
   -------------------------------------------------------------------------
   Projects removed per request. No projects are displayed on the Projects
   page. The experiments catalogue (10 experiments) remains available via
   the Experiments page.
   ------------------------------------------------------------------------- */
var projects = [];

/* -------------------------------------------------------------------------
   8. CLOUD COMPUTING (CC) - COURSE HANDOUT
   -------------------------------------------------------------------------
   Content transcribed from the supplied B.Tech CSE (Data Science) course
   handout. Do not invent modules here; edit only to match the official CHO.
   ------------------------------------------------------------------------- */
var cloudComputing = {
  title: "Cloud Computing",
  code: "CC",
  description: "Course handout for Cloud Computing.",
  subjectCode: "CC",
  faculty: "",
  modules: [
    {
      number: 1,
      title: "Fundamental Cloud Computing and Virtualization",
      periods: 10,
      topics: [
        "Cloud Computing: Origin and influences, basic concepts and terminology, goals and benefits, risks and challenges, roles and boundaries and cloud characteristics.",
        "Introduction to Virtualization: Characteristics, taxonomy of virtualization technologies, pros and cons of virtualization.",
        "Virtualization Technologies: Xen, VMware and Hyper-V."
      ]
    },
    {
      number: 2,
      title: "Understanding Cloud Models and Architectures",
      periods: 8,
      topics: [
        "Cloud Models: NIST model, Cloud Cube model.",
        "Deployment models: Public, Private, Hybrid and Community.",
        "Service models: IaaS, PaaS and SaaS.",
        "Understanding Cloud Architecture: Exploring the cloud computing stack (composability, infrastructure, platforms, virtual appliances, communication protocols, applications).",
        "Connecting to the Cloud: The Jolicloud Netbook OS and Chromium OS - the browser as an operating system."
      ]
    },
    {
      number: 3,
      title: "Understanding Cloud Services, Applications and Capacity Planning",
      periods: 9,
      topics: [
        "Cloud Services and Applications: Infrastructure as a Service (IaaS) workloads, pods, aggregation and silos.",
        "Platform as a Service (PaaS), Software as a Service (SaaS): SaaS characteristics, Open SaaS and SOA, Salesforce.com and CRM SaaS.",
        "Identity as a Service (IDaaS): Identity, networked identity service classes, identity system codes of conduct, IDaaS interoperability.",
        "Compliance as a Service (CaaS).",
        "Capacity Planning: Defining baseline and metrics (baseline measurements, system metrics, load testing, resource ceilings, server and instance types).",
        "Network capacity and scaling."
      ]
    },
    {
      number: 4,
      title: "Exploring Platform as a Service (PaaS)",
      periods: 10,
      topics: [
        "PaaS Application Frameworks: Drupal, Eccentex AppBase 3.0, LongJump, Squarespace, WaveMaker and Wolf Frameworks.",
        "Exploring PaaS using Google Web Services: Surveying the Google application portfolio, Google Toolkit and working with Google App Engine.",
        "Exploring PaaS using Microsoft Cloud Services: Exploring Microsoft cloud services, defining the Windows Azure Platform, Windows Live (Essentials, Home and for Mobile)."
      ]
    },
    {
      number: 5,
      title: "Exploring Infrastructure as a Service (IaaS)",
      periods: 8,
      topics: [
        "Understanding Amazon Web Services: AWS components and services.",
        "Working with Elastic Compute Cloud (EC2): Amazon Machine Images, pricing models, system images and software, creating an account and instance on EC2.",
        "Working with Amazon Storage Systems: Amazon Simple Storage System (S3), Amazon Elastic Block Store (EBS) and CloudFront.",
        "Understanding Amazon Database Services: Amazon SimpleDB, Amazon Relational Database Service (RDS) and choosing a database for AWS."
      ]
    }
  ]
};

/* -------------------------------------------------------------------------
   9. LEARNING PLATFORM DATA
   -------------------------------------------------------------------------
   Official syllabus content is kept separate from additional learning
   resources. Module names, topic lists and period counts match the existing
   cloudComputing and modules arrays exactly - no new syllabus claims are
   invented here.

   Topics with detailed explanations, FAQs, practice questions, skills,
   learning paths, careers, projects and interview content follow below.
   ------------------------------------------------------------------------- */

/* ---- DS topics derived from existing DS modules (official syllabus) ---- */
var dsModules = [
  {
    number: 1,
    title: "Types of Data Analysis",
    periods: null,
    description: "Building a DataFrame from a Python dictionary, inspecting it with head() and shape, then persisting it three ways - CSV, JSON and Excel - and reading each format back.",
    topics: [
      { id: "ds-m1-t1", title: "Data Analysis Fundamentals", type: "official" },
      { id: "ds-m1-t2", title: "Pandas DataFrame Basics", type: "official" },
      { id: "ds-m1-t3", title: "CSV, JSON and Excel Persistence", type: "official" }
    ]
  },
  {
    number: 2,
    title: "Extracting Meaning from Data",
    periods: null,
    description: "Calling a REST API with requests and parsing JSON into a DataFrame, and creating, querying and updating a SQLite database from Python.",
    topics: [
      { id: "ds-m2-t1", title: "REST APIs and JSON", type: "official" },
      { id: "ds-m2-t2", title: "SQLite Database Basics", type: "official" }
    ]
  },
  {
    number: 3,
    title: "Feature Selection and Decision Tree Foundations",
    periods: null,
    description: "Cleaning data - missing values, categorical encoding, outlier detection with 1.5 x IQR rule, and text extraction with regular expressions.",
    topics: [
      { id: "ds-m3-t1", title: "Data Cleaning and Missing Values", type: "official" },
      { id: "ds-m3-t2", title: "Categorical Encoding", type: "official" },
      { id: "ds-m3-t3", title: "Outlier Detection (IQR)", type: "official" },
      { id: "ds-m3-t4", title: "Regular Expressions", type: "official" }
    ]
  },
  {
    number: 4,
    title: "Ensemble Learning",
    periods: null,
    description: "Hierarchical MultiIndex lookups, stack() and unstack() reshaping, and merging datasets with pd.merge() and combine_first().",
    topics: [
      { id: "ds-m4-t1", title: "MultiIndex and Hierarchical Indexing", type: "official" },
      { id: "ds-m4-t2", title: "Reshaping: Stack and Unstack", type: "official" },
      { id: "ds-m4-t3", title: "Merging and Combining DataFrames", type: "official" }
    ]
  },
  {
    number: 5,
    title: "Dimensionality Reduction",
    periods: null,
    description: "Plotting workflow - line, scatter, histogram, KDE, box, pair plots, subplots and PNG export over Iris and custom datasets.",
    topics: [
      { id: "ds-m5-t1", title: "Data Visualization Fundamentals", type: "official" },
      { id: "ds-m5-t2", title: "Matplotlib and Seaborn Plots", type: "official" },
      { id: "ds-m5-t3", title: "Subplots and Figure Export", type: "official" }
    ]
  }
];

/* Additional DS learning resources mapped to existing experiments (not official syllabus) */
var dsResources = {
  "ds-m1-t1": {
    subject: "ds",
    moduleNumber: 1,
    moduleTitle: "Types of Data Analysis",
    explanation: {
      definition: "Data analysis is the process of inspecting, cleaning, transforming and modelling data to discover useful information and support decision-making.",
      whyNeeded: "Raw data is rarely ready to use. Analysis turns numbers and text into insights that guide decisions.",
      howItWorks: "Collect data, clean it, explore it with summary statistics, visualise patterns, and draw conclusions.",
      realWorldExample: "A retail store analyses daily sales to decide which products to restock.",
      technicalExample: "Using pandas to load a CSV and compute mean, median and standard deviation of a column.",
      advantages: ["Evidence-based decisions", "Reveals hidden patterns", "Repeatable process"],
      limitations: ["Quality depends on input data", "Can be misinterpreted without context"],
      keyTerms: ["Dataset", "DataFrame", "Column", "Row", "Missing value", "Outlier"],
      examDefinition: "Data analysis is the process of inspecting, cleansing, transforming and modelling data to discover useful information, inform conclusions and support decision-making.",
      faqs: [
        { q: "What is data analysis?", a: "Data analysis is the process of inspecting, cleaning, transforming and modelling data to discover useful information and support decision-making." },
        { q: "Why is data cleaning important?", a: "Dirty data leads to wrong conclusions. Cleaning removes errors, fills missing values and fixes formats before analysis." }
      ],
      practice: {
        twoMark: [{ q: "Define data analysis.", a: "Data analysis is the process of inspecting, cleansing, transforming and modelling data to discover useful information and support decision-making." }],
        fourMark: [{ q: "List the steps of data analysis.", a: "1) Collect data, 2) Clean data, 3) Explore data, 4) Visualise patterns, 5) Draw conclusions and report findings." }],
        eightMark: [{ q: "Explain the complete data analysis process with an example.", a: "Data analysis follows these steps: (1) Define the question - what decision needs data support? (2) Collect data from relevant sources such as databases, APIs or files. (3) Clean the data - handle missing values, remove duplicates, fix formats. (4) Explore the data with summary statistics and visualisations to find patterns. (5) Analyse using appropriate methods - comparisons, correlations, or models. (6) Interpret results and communicate findings through charts and reports. Example: a retailer analyses daily sales - collects transaction data, cleans missing entries, finds that weekend sales are 30% higher, and recommends extra staffing on weekends." }],
        mcq: [{ q: "Which of the following is a goal of data analysis?", options: ["Delete data", "Discover useful information", "Ignore outliers", "Store files only"], answer: "Discover useful information", explanation: "Data analysis aims to turn raw data into useful information for decisions." }]
      },
      relatedSkills: ["python", "pandas"],
      relatedTopics: ["ds-m1-t2", "ds-m1-t3"]
    }
  },
  "ds-m1-t2": {
    subject: "ds",
    moduleNumber: 1,
    moduleTitle: "Types of Data Analysis",
    explanation: {
      definition: "A pandas DataFrame is a two-dimensional, size-mutable, potentially heterogeneous tabular data structure with labelled axes (rows and columns).",
      whyNeeded: "DataFrames let you store and manipulate structured data with column names and row labels, just like a spreadsheet or SQL table.",
      howItWorks: "Create a DataFrame from a dictionary, list or file. Each column is a Series; each row has an index label. Use head(), shape, info() and describe() to inspect it.",
      realWorldExample: "A student marks table with columns Name, Roll Number, Department and Marks stored as a DataFrame.",
      technicalExample: "df = pd.DataFrame({\"Name\":[\"shiva\",\"jai\"], \"Marks\":[85,90]}); print(df.head())",
      advantages: ["Easy column access", "Built-in statistics", "Handles missing data"],
      limitations: ["Memory use grows with data size", "Not ideal for very large datasets"],
      keyTerms: ["DataFrame", "Series", "Index", "Column", "head()", "shape"],
      examDefinition: "A pandas DataFrame is a two-dimensional labelled data structure with columns of potentially different types, used for data manipulation and analysis.",
      faqs: [
        { q: "What is a DataFrame?", a: "A two-dimensional labelled data structure with columns of potentially different types." },
        { q: "How do you inspect a DataFrame?", a: "Use head() for first rows, shape for dimensions, info() for data types and describe() for statistics." }
      ],
      practice: {
        twoMark: [{ q: "What is a DataFrame in pandas?", a: "A two-dimensional labelled data structure with columns of potentially different types." }],
        fourMark: [{ q: "How do you create and inspect a DataFrame?", a: "Create with pd.DataFrame(dict). Inspect with head(), shape, info() and describe()." }],
        eightMark: [{ q: "Explain pandas DataFrames with a complete code example and expected output.", a: "A pandas DataFrame is a two-dimensional labelled data structure. Create one from a dictionary:\n\nimport pandas as pd\ndata = {\"Name\":[\"shiva\",\"jai\",\"harsha\"], \"Marks\":[85,90,78]}\ndf = pd.DataFrame(data)\nprint(df)\nprint(df.shape)\nprint(df.describe())\n\nExpected output:\n     Name  Marks\n0   shiva     85\n1     jai     90\n2  harsha     78\n(3, 2)\n       Marks\ncount   3.0\nmean   84.33\nstd     6.03\nmin    78.00\n25%    81.50\n50%    85.00\n75%    87.50\nmax    90.00\n\nThis shows the table, its dimensions (3 rows, 2 columns), and summary statistics (count, mean, std, min, quartiles, max)." }],
        mcq: [{ q: "Which function shows the first 5 rows of a DataFrame?", options: ["head()", "tail()", "info()", "describe()"], answer: "head()", explanation: "head() displays the first n rows (default 5)." }]
      },
      relatedSkills: ["pandas", "python"],
      relatedTopics: ["ds-m1-t1", "ds-m1-t3"]
    }
  },
  "ds-m1-t3": {
    subject: "ds",
    moduleNumber: 1,
    moduleTitle: "Types of Data Analysis",
    explanation: {
      definition: "Persistence is saving a DataFrame to disk in a file format and reading it back later without losing structure.",
      whyNeeded: "Analysis results must be saved so they can be reused, shared or loaded in another session.",
      howItWorks: "Use to_csv(), to_json() and to_excel() to write files; use read_csv(), read_json() and read_excel() to read them back.",
      realWorldExample: "Saving cleaned student data to CSV so another analyst can load it without re-running the cleaning code.",
      technicalExample: "df.to_csv(\"output.csv\", index=False); df2 = pd.read_csv(\"output.csv\")",
      advantages: ["Data survives program restarts", "Shareable across tools", "Multiple format support"],
      limitations: ["File I/O is slower than in-memory", "Large files need chunking"],
      keyTerms: ["to_csv()", "read_csv()", "to_json()", "read_json()", "to_excel()", "read_excel()", "index=False"],
      examDefinition: "Persistence is the process of saving a DataFrame to a file (CSV, JSON or Excel) and reading it back into memory later.",
      faqs: [
        { q: "Which pandas function saves a DataFrame to CSV?", a: "to_csv() saves a DataFrame to a CSV file." },
        { q: "What does index=False do in to_csv()?", a: "It prevents pandas from writing row numbers as an extra column in the file." }
      ],
      practice: {
        twoMark: [{ q: "Write the syntax to save a DataFrame to CSV.", a: "df.to_csv(\"filename.csv\", index=False)" }],
        fourMark: [{ q: "Compare CSV, JSON and Excel for saving DataFrames.", a: "CSV is simple and widely supported. JSON is good for web APIs. Excel preserves formatting and multiple sheets but needs an engine." }],
        eightMark: [{ q: "Explain how to persist a pandas DataFrame to CSV, JSON and Excel with code examples.", a: "Saving a DataFrame to disk:\n\nimport pandas as pd\ndf = pd.DataFrame({\"Name\":[\"shiva\",\"jai\"], \"Marks\":[85,90]})\n\n# CSV\ndf.to_csv(\"data.csv\", index=False)\ndf2 = pd.read_csv(\"data.csv\")\n\n# JSON\ndf.to_json(\"data.json\", orient=\"records\", indent=4)\ndf3 = pd.read_json(\"data.json\")\n\n# Excel\ndf.to_excel(\"data.xlsx\", sheet_name=\"Sheet1\", index=False)\ndf4 = pd.read_excel(\"data.xlsx\", sheet_name=\"Sheet1\")\n\nUse CSV for simple tabular exchange, JSON for web APIs, and Excel when you need formatting or multiple sheets. Always use index=False to avoid writing row numbers as an extra column." }],
        mcq: [{ q: "Which function reads an Excel file into a DataFrame?", options: ["read_csv()", "read_excel()", "read_json()", "read_sql()"], answer: "read_excel()", explanation: "read_excel() loads an .xlsx workbook into a DataFrame." }]
      },
      relatedSkills: ["pandas"],
      relatedTopics: ["ds-m1-t2"]
    }
  },
  "ds-m2-t1": {
    subject: "ds",
    moduleNumber: 2,
    moduleTitle: "Extracting Meaning from Data",
    explanation: {
      definition: "A REST API is a web service that returns data (often JSON) over HTTP using standard methods like GET and POST.",
      whyNeeded: "Live data from websites, servers and applications must be fetched programmatically for analysis.",
      howItWorks: "Send an HTTP request to a URL, receive a JSON response, parse it with response.json() and load it into a DataFrame.",
      realWorldExample: "Fetching the latest stock prices from a finance API to analyse trends.",
      technicalExample: "import requests; r = requests.get(url); df = pd.DataFrame(r.json())",
      advantages: ["Real-time data", "No manual copying", "Automatable"],
      limitations: ["Needs internet", "Rate limits may apply", "APIs can change"],
      keyTerms: ["REST", "API", "HTTP", "GET", "JSON", "endpoint", "status code"],
      examDefinition: "A REST API is an HTTP-based web service that exposes data, typically in JSON format, which clients can request using standard methods such as GET.",
      faqs: [
        { q: "What does response.status_code tell you?", a: "It shows whether the request succeeded (200) or failed (404, 500, etc.)." },
        { q: "How do you parse a JSON API response?", a: "Call response.json() on the Response object to convert JSON text into Python lists or dictionaries." }
      ],
      practice: {
        twoMark: [{ q: "What is a REST API?", a: "An HTTP-based web service that returns data, typically in JSON, using methods like GET and POST." }],
        fourMark: [{ q: "How do you fetch API data into pandas?", a: "Use requests.get(url), check status_code, parse with .json(), then pass to pd.DataFrame()." }],
        eightMark: [{ q: "Explain how to fetch data from a REST API and load it into a pandas DataFrame, with code and expected output.", a: "Steps: (1) Import requests. (2) Send GET request to the API endpoint. (3) Check the status code (200 = success). (4) Parse the JSON response with response.json(). (5) Load into a DataFrame with pd.DataFrame().\n\nimport requests\nimport pandas as pd\n\nresponse = requests.get(\"https://api.example.com/data\")\nif response.status_code == 200:\n    data = response.json()\n    df = pd.DataFrame(data)\n    print(df.head())\nelse:\n    print(\"Request failed:\", response.status_code)\n\nExpected output: a DataFrame with the API data printed, or an error status code if the request failed." }],
        mcq: [{ q: "Which HTTP status code means success?", options: ["200", "404", "500", "403"], answer: "200", explanation: "200 OK means the request succeeded." }]
      },
      relatedSkills: ["python", "sql"],
      relatedTopics: ["ds-m2-t2"]
    }
  },
  "ds-m2-t2": {
    subject: "ds",
    moduleNumber: 2,
    moduleTitle: "Extracting Meaning from Data",
    explanation: {
      definition: "SQLite is a lightweight, file-based relational database that requires no separate server process.",
      whyNeeded: "Structured data often needs to be stored, queried and updated reliably, and SQLite works entirely inside Python.",
      howItWorks: "Connect with sqlite3.connect(), create a cursor, run SQL with CREATE/INSERT/SELECT/UPDATE/DELETE, then commit changes.",
      realWorldExample: "Storing student records in Engineer.db and querying them back into a pandas DataFrame.",
      technicalExample: "conn = sqlite3.connect(\"Engineer.db\"); curr.execute(\"SELECT * FROM Engineers\"); rows = curr.fetchall()",
      advantages: ["Serverless", "Single file", "Standard SQL"],
      limitations: ["Not for high-concurrency writes", "Limited user management"],
      keyTerms: ["sqlite3.connect()", "cursor", "execute()", "commit()", "fetchall()", "CREATE TABLE", "SELECT"],
      examDefinition: "SQLite is a serverless, file-based relational database engine that lets Python programs store and query structured data using SQL.",
      faqs: [
        { q: "Why is conn.commit() required?", a: "It saves the changes made by INSERT, UPDATE or DELETE to the database file." },
        { q: "What does curr.fetchall() return?", a: "A list of tuples, one tuple per row returned by the SELECT query." }
      ],
      practice: {
        twoMark: [{ q: "Which Python module is used for SQLite?", a: "sqlite3" }],
        fourMark: [{ q: "List the steps to query a SQLite database from Python.", a: "1) Connect, 2) Create cursor, 3) Execute SQL, 4) Fetch results, 5) Commit if changes were made." }],
        eightMark: [{ q: "Explain how to query a SQLite database from Python with code and expected output.", a: "Steps: (1) Connect with sqlite3.connect(). (2) Create a cursor with conn.cursor(). (3) Execute SQL with curr.execute(). (4) Fetch results with curr.fetchall(). (5) Commit changes with conn.commit(). Close the connection.\n\nimport sqlite3\nconn = sqlite3.connect(\"Engineer.db\")\ncurr = conn.cursor()\ncurr.execute(\"SELECT name, marks FROM students WHERE marks > 80\")\nrows = curr.fetchall()\nfor row in rows:\n    print(row)\nconn.close()\n\nExpected output: one line per matching student, e.g. ('shiva', 85) ('jai', 90). Each row is a tuple of the selected columns." }],
        mcq: [{ q: "Which method retrieves all rows from a query?", options: ["fetchone()", "fetchall()", "fetchmany()", "getall()"], answer: "fetchall()", explanation: "fetchall() returns every row as a list of tuples." }]
      },
      relatedSkills: ["sql", "python"],
      relatedTopics: ["ds-m2-t1"]
    }
  },
  "ds-m3-t1": {
    subject: "ds",
    moduleNumber: 3,
    moduleTitle: "Feature Selection and Decision Tree Foundations",
    explanation: {
      definition: "Missing values are empty or NaN entries in a dataset that must be handled before analysis.",
      whyNeeded: "Missing data can break calculations, bias results and cause models to fail.",
      howItWorks: "Detect with isna(), remove with dropna(), or fill with fillna() using a constant, mean or median.",
      realWorldExample: "A survey form where some respondents skipped the age question; those rows must be handled before computing average age.",
      technicalExample: "df.isna().sum(); df.dropna(); df.fillna(0)",
      advantages: ["Cleaner data", "Reliable statistics", "Model-ready"],
      limitations: ["dropna() can lose useful rows", "fillna() can invent data"],
      keyTerms: ["NaN", "isna()", "notna()", "dropna()", "fillna()", "null"],
      examDefinition: "Missing values are absent or not-a-number (NaN) entries in a dataset, detected with isna() and handled with dropna() or fillna().",
      faqs: [
        { q: "What is NaN in pandas?", a: "NaN means Not a Number and represents missing or undefined numeric data." },
        { q: "When should you use dropna() vs fillna()?", a: "Use dropna() when missing rows are few and not important; use fillna() when you want to keep all rows and replace gaps with a sensible value." }
      ],
      practice: {
        twoMark: [{ q: "How do you count missing values in a DataFrame?", a: "df.isna().sum() returns the count of missing values per column." }],
        fourMark: [{ q: "Explain dropna() and fillna().", a: "dropna() removes rows or columns containing missing values. fillna(value) replaces missing values with the specified value." }],
        eightMark: [{ q: "Explain missing value handling in pandas with code examples for detection, removal and imputation.", a: "Detect missing values: df.isna() returns True/False for each cell; df.isna().sum() counts missing per column.\n\nRemove missing values:\n- df.dropna() drops any row with a missing value.\n- df.dropna(axis=1) drops columns with missing values.\n- df.dropna(thresh=2) keeps rows with at least 2 non-missing values.\n\nFill missing values:\n- df.fillna(0) replaces all missing with 0.\n- df[\"Age\"].fillna(df[\"Age\"].median()) fills with median.\n- df.fillna({\"Age\": 0, \"City\": \"Unknown\"}) fills different columns differently.\n\nExample output of df.isna().sum():\nName      0\nAge       2\nCity      1\ndtype: int64\nThis shows Age has 2 missing values and City has 1." }],
        mcq: [{ q: "Which method removes rows with missing values?", options: ["fillna()", "dropna()", "isna()", "notna()"], answer: "dropna()", explanation: "dropna() drops rows/columns that contain missing values." }]
      },
      relatedSkills: ["pandas", "data-cleaning"],
      relatedTopics: ["ds-m3-t2", "ds-m3-t3"]
    }
  },
  "ds-m3-t2": {
    subject: "ds",
    moduleNumber: 3,
    moduleTitle: "Feature Selection and Decision Tree Foundations",
    explanation: {
      definition: "Categorical encoding converts text categories (male/female, CSE/ECE) into numbers so machine-learning models can use them.",
      whyNeeded: "Most models only accept numeric input, so text labels must be mapped to numbers.",
      howItWorks: "Use map() or replace() with a dictionary to convert each text value to a number.",
      realWorldExample: "Converting a Gender column with male/female to 1/0 for a model.",
      technicalExample: "df[\"Gender\"] = df[\"Gender\"].map({\"male\": 1, \"female\": 0})",
      advantages: ["Model-ready data", "Simple to apply", "Reversible"],
      limitations: ["map() returns NaN for unseen values", "Encoded numbers are labels, not rankings"],
      keyTerms: ["map()", "replace()", "encoding", "categorical", "label"],
      examDefinition: "Categorical encoding converts text categories into numeric values using map() or replace() so they can be used by machine-learning models.",
      faqs: [
        { q: "What is the difference between map() and replace()?", a: "Both convert values using a dict, but map() returns NaN for values not in the dict, while replace() leaves them unchanged." },
        { q: "Is 0/1 encoding a ranking?", a: "No. It is a label encoding; 0 and 1 do not imply magnitude." }
      ],
      practice: {
        twoMark: [{ q: "Write code to encode male=1, female=0.", a: "df[\"Gender\"] = df[\"Gender\"].map({\"male\": 1, \"female\": 0})" }],
        fourMark: [{ q: "Why must text be encoded before modelling?", a: "Machine-learning models operate on numbers, so text categories must be converted to numeric codes." }],
        eightMark: [{ q: "Explain categorical encoding in pandas with map() and replace(), including code examples and differences.", a: "Categorical encoding converts text labels into numbers so models can use them.\n\nUsing map():\ndf[\"Gender\"] = df[\"Gender\"].map({\"male\": 1, \"female\": 0})\n- map() uses a dictionary to convert each value.\n- Values not in the dictionary become NaN.\n\nUsing replace():\ndf[\"Department\"] = df[\"Department\"].replace({\"CSE\": 1, \"ECE\": 2, \"IT\": 3})\n- replace() also uses a dictionary.\n- Values not in the dictionary are left unchanged (not NaN).\n\nExample:\nBefore: Gender = [\"male\", \"female\", \"male\"]\nAfter:  Gender = [1, 0, 1]\n\nKey difference: map() returns NaN for unseen values; replace() leaves them unchanged." }],
        mcq: [{ q: "Which method silently returns NaN for values not in the dictionary?", options: ["replace()", "map()", "fillna()", "dropna()"], answer: "map()", explanation: "map() returns NaN for any value not present in the mapping dictionary." }]
      },
      relatedSkills: ["pandas", "data-cleaning"],
      relatedTopics: ["ds-m3-t1", "ds-m3-t4"]
    }
  },
  "ds-m3-t3": {
    subject: "ds",
    moduleNumber: 3,
    moduleTitle: "Feature Selection and Decision Tree Foundations",
    explanation: {
      definition: "An outlier is a data point that differs significantly from other observations, often detected using the interquartile range (IQR).",
      whyNeeded: "Outliers can skew averages, distort models and hide real patterns.",
      howItWorks: "Compute Q1 (25th percentile) and Q3 (75th percentile), IQR = Q3 - Q1. Points below Q1 - 1.5*IQR or above Q3 + 1.5*IQR are outliers.",
      realWorldExample: "A class where most students score 60-90 but one scores 200 - that score is an outlier.",
      technicalExample: "Q1 = df[\"Marks\"].quantile(0.25); Q3 = df[\"Marks\"].quantile(0.75); IQR = Q3 - Q1",
      advantages: ["Finds unusual values", "Protects models from skew", "Objective rule"],
      limitations: ["1.5*IQR is a convention, not a law", "Some outliers are valid data"],
      keyTerms: ["outlier", "IQR", "Q1", "Q3", "quantile()", "1.5*IQR rule"],
      examDefinition: "Outliers are values beyond Q1 - 1.5*IQR or Q3 + 1.5*IQR, where Q1 and Q3 are the 25th and 75th percentiles.",
      faqs: [
        { q: "What is IQR?", a: "IQR (interquartile range) = Q3 - Q1, the spread of the middle 50% of data." },
        { q: "Which values are outliers by the 1.5*IQR rule?", a: "Values below Q1 - 1.5*IQR or above Q3 + 1.5*IQR." }
      ],
      practice: {
        twoMark: [{ q: "Write the IQR formula.", a: "IQR = Q3 - Q1" }],
        fourMark: [{ q: "How do you find outliers using IQR?", a: "Compute Q1 and Q3, then IQR = Q3 - Q1. Values below Q1 - 1.5*IQR or above Q3 + 1.5*IQR are outliers." }],
        eightMark: [{ q: "Explain outlier detection using the 1.5 * IQR rule with code and a worked example.", a: "The IQR rule identifies outliers as values far from the middle 50% of data.\n\nSteps:\n1. Sort the data.\n2. Find Q1 (25th percentile) and Q3 (75th percentile).\n3. Compute IQR = Q3 - Q1.\n4. Lower bound = Q1 - 1.5 * IQR; Upper bound = Q3 + 1.5 * IQR.\n5. Values outside these bounds are outliers.\n\nimport pandas as pd\ndf = pd.DataFrame({\"Marks\":[55,60,65,70,75,80,85,90,95,200]})\nQ1 = df[\"Marks\"].quantile(0.25)   # 65\nQ3 = df[\"Marks\"].quantile(0.75)   # 90\nIQR = Q3 - Q1                     # 25\nlower = Q1 - 1.5*IQR              # 27.5\nupper = Q3 + 1.5*IQR              # 127.5\noutliers = df[(df[\"Marks\"] < lower) | (df[\"Marks\"] > upper)]\nprint(outliers)\n\nExpected output: the row with Marks = 200 is flagged as an outlier because 200 > 127.5." }],
        mcq: [{ q: "What does Q1 represent?", options: ["25th percentile", "50th percentile", "75th percentile", "100th percentile"], answer: "25th percentile", explanation: "Q1 is the first quartile, the 25th percentile." }]
      },
      relatedSkills: ["statistics", "data-cleaning"],
      relatedTopics: ["ds-m3-t1", "ds-m3-t2"]
    }
  },
  "ds-m3-t4": {
    subject: "ds",
    moduleNumber: 3,
    moduleTitle: "Feature Selection and Decision Tree Foundations",
    explanation: {
      definition: "Regular expressions (regex) are patterns used to match, search and extract text from strings.",
      whyNeeded: "Free-form text such as emails, phone numbers and roll numbers must be extracted or validated programmatically.",
      howItWorks: "Use re.findall() for all matches, re.search() for the first match, re.sub() to replace, and re.split() to divide text.",
      realWorldExample: "Extracting all email addresses from a block of customer feedback.",
      technicalExample: "import re; re.findall(r\"\\d{10}\", \"My number is 8919952311\")",
      advantages: ["Powerful text matching", "Concise", "Standard across languages"],
      limitations: ["Hard to read for complex patterns", "Easy to make mistakes"],
      keyTerms: ["re.findall()", "re.search()", "re.sub()", "re.split()", "pattern", "raw string"],
      examDefinition: "Regular expressions are character patterns used to search, match, extract and replace text using functions such as re.findall(), re.search() and re.sub().",
      faqs: [
        { q: "What does re.findall() return?", a: "A list of all non-overlapping matches of the pattern in the string." },
        { q: "What is a raw string in regex?", a: "An r\"...\" string keeps backslashes literal so \\d is not treated as an escape sequence." }
      ],
      practice: {
        twoMark: [{ q: "Which function finds all phone numbers in text?", a: "re.findall(r\"\\d{10}\", text)" }],
        fourMark: [{ q: "Compare re.search() and re.findall().", a: "re.search() returns the first match as an object; re.findall() returns all matches as a list." }],
        eightMark: [{ q: "Explain regular expressions in Python with re.findall(), re.search(), re.sub() and re.split(), including code examples.", a: "Regular expressions are patterns for matching text.\n\nimport re\ntext = \"Contact: 8919952311 or email me@test.com\"\n\n# Find all matches\nphones = re.findall(r\"\\d{10}\", text)   # ['8919952311']\n\n# First match only\nm = re.search(r\"\\d{10}\", text)\nprint(m.group() if m else None)         # 8919952311\n\n# Replace\nclean = re.sub(r\"\\d{10}\", \"[HIDDEN]\", text)\nprint(clean)                             # Contact: [HIDDEN] or email me@test.com\n\n# Split\nparts = re.split(r\"\\s+\", \"a  b   c\")   # ['a', 'b', 'c']\n\nUse raw strings (r\"...\") so backslashes stay literal. \\d matches any digit, {10} means exactly 10." }],
        mcq: [{ q: "What does \\d{10} match?", options: ["Exactly 10 digits", "10 or more digits", "Any digit", "10 letters"], answer: "Exactly 10 digits", explanation: "\\d{10} matches exactly ten digit characters." }]
      },
      relatedSkills: ["python", "data-cleaning"],
      relatedTopics: ["ds-m3-t1"]
    }
  },
  "ds-m4-t1": {
    subject: "ds",
    moduleNumber: 4,
    moduleTitle: "Ensemble Learning",
    explanation: {
      definition: "A MultiIndex is a DataFrame index with multiple levels, allowing hierarchical grouping such as Department then Name.",
      whyNeeded: "When data has natural hierarchy, a single-level index is not enough; multiple index levels preserve relationships.",
      howItWorks: "Create with index=[[level1],[level2]], name levels with index.names, and access with .loc[label] or .loc[(l1,l2)].",
      realWorldExample: "Student marks grouped by Department, then by student name within each department.",
      technicalExample: "df = pd.DataFrame({\"Marks\":[...]}, index=[[\"CSE\",\"CSE\"],[\"shiva\",\"jai\"]]); df.index.names = [\"Department\",\"Name\"]",
      advantages: ["Hierarchical access", "Compact storage", "Group-based queries"],
      limitations: ["Harder to reset to flat", "Can be confusing for beginners"],
      keyTerms: ["MultiIndex", "index.names", ".loc[]", "reset_index()", "hierarchical"],
      examDefinition: "A MultiIndex is a multi-level row index that allows hierarchical access to data using multiple labels per row.",
      faqs: [
        { q: "How do you access one row in a MultiIndex?", a: "Use df.loc[(\"level1\",\"level2\")] with a tuple of labels." },
        { q: "How do you turn a MultiIndex back into columns?", a: "Call df.reset_index() to move index levels into regular columns." }
      ],
      practice: {
        twoMark: [{ q: "What is a MultiIndex?", a: "A row index with multiple levels for hierarchical data access." }],
        fourMark: [{ q: "How do you select data from a MultiIndex?", a: "Use .loc[label] for one level or .loc[(l1,l2)] for a specific row across levels." }],
        eightMark: [{ q: "Explain MultiIndex hierarchical indexing in pandas with creation, access and reset examples.", a: "A MultiIndex lets you index rows by multiple levels, such as Department then Name.\n\nimport pandas as pd\ndf = pd.DataFrame(\n    {\"Marks\":[85,90,78,88]},\n    index=[[\"CSE\",\"CSE\",\"ECE\",\"ECE\"],[\"shiva\",\"jai\",\"harsha\",\"rita\"]]\ndf.index.names = [\"Department\",\"Name\"]\nprint(df)\n\n# Access one level\nprint(df.loc[\"CSE\"])          # all CSE students\n# Access specific row\nprint(df.loc[(\"ECE\",\"harsha\")])  # 78\n# Reset to flat\nprint(df.reset_index())\n\nExpected output shows a hierarchical table where you can drill down by department, then by name, then flatten back to columns." }],
        mcq: [{ q: "Which method converts a MultiIndex back to columns?", options: ["set_index()", "reset_index()", "loc[]", "iloc[]"], answer: "reset_index()", explanation: "reset_index() moves index levels into regular columns." }]
      },
      relatedSkills: ["pandas"],
      relatedTopics: ["ds-m4-t2", "ds-m4-t3"]
    }
  },
  "ds-m4-t2": {
    subject: "ds",
    moduleNumber: 4,
    moduleTitle: "Ensemble Learning",
    explanation: {
      definition: "stack() folds columns into the row index (wide to long); unstack() spreads the index back into columns (long to wide).",
      whyNeeded: "Different analyses need different layouts: wide for comparing categories side by side, long for plotting and modelling.",
      howItWorks: "df.stack() moves each column value down into the index; stacked.unstack() restores the original wide layout.",
      realWorldExample: "Converting a subject-wise marks table (columns = subjects) into a long list of (student, subject, marks) rows.",
      technicalExample: "stacked = df.stack(); original = stacked.unstack()",
      advantages: ["Flexible layout", "Reversible", "Good for plotting"],
      limitations: ["stack() drops NaN by default", "Returns a Series, not a DataFrame"],
      keyTerms: ["stack()", "unstack()", "wide format", "long format", "Series"],
      examDefinition: "stack() converts wide-format data to long format by moving columns into the row index; unstack() reverses the process.",
      faqs: [
        { q: "What does stack() return?", a: "A Series with a MultiIndex (column values moved into the index)." },
        { q: "Is stack() the inverse of unstack()?", a: "Yes, stacked.unstack() restores the original DataFrame shape." }
      ],
      practice: {
        twoMark: [{ q: "What does stack() do?", a: "It folds columns down into the row index, converting wide to long format." }],
        fourMark: [{ q: "When would you use unstack()?", a: "Use unstack() to convert long-format data back to wide format, spreading the index back into columns." }],
        eightMark: [{ q: "Explain stack() and unstack() in pandas with wide-to-long and long-to-wide examples.", a: "stack() converts wide-format data to long format by moving column names into the row index. unstack() reverses the process.\n\nimport pandas as pd\ndf = pd.DataFrame(\n    {\"Math\":[85,90], \"Science\":[78,88]},\n    index=[\"shiva\",\"jai\"]\nprint(\"Wide:\")\nprint(df)\n\nstacked = df.stack()\nprint(\"Long (stacked):\")\nprint(stacked)\n\noriginal = stacked.unstack()\nprint(\"Back to wide:\")\nprint(original)\n\nExpected output:\nWide:\n       Math  Science\nshiva    85      78\njai      90      88\n\nLong (stacked):\nshiva  Math      85\n       Science   78\njai    Math      90\n       Science   88\ndtype: int64\n\nstack() returns a Series with a MultiIndex; unstack() restores the DataFrame." }],
        mcq: [{ q: "stack() returns which type?", options: ["DataFrame", "Series", "list", "dict"], answer: "Series", explanation: "stack() returns a Series with a MultiIndex." }]
      },
      relatedSkills: ["pandas"],
      relatedTopics: ["ds-m4-t1", "ds-m4-t3"]
    }
  },
  "ds-m4-t3": {
    subject: "ds",
    moduleNumber: 4,
    moduleTitle: "Ensemble Learning",
    explanation: {
      definition: "Merging combines two DataFrames on a shared key column using join types: inner, outer, left and right.",
      whyNeeded: "Real data is split across tables; merging brings related information together for analysis.",
      howItWorks: "pd.merge(df1, df2, on=\"ID\", how=\"inner\") matches rows where the key exists in both tables; left keeps all left rows; outer keeps everything.",
      realWorldExample: "Joining a students table with a marks table on student ID.",
      technicalExample: "df3 = pd.merge(df1, df2, on=\"ID\", how=\"inner\")",
      advantages: ["Combines related data", "Four join types", "Key-based matching"],
      limitations: ["NaN appears in outer/left joins", "Duplicate keys can multiply rows"],
      keyTerms: ["pd.merge()", "inner", "outer", "left", "right", "join key"],
      examDefinition: "pd.merge() joins two DataFrames on a shared column using inner, outer, left or right join types.",
      faqs: [
        { q: "What does an inner join keep?", a: "Only rows where the key exists in both tables." },
        { q: "What does a left join keep?", a: "Every row from the left table, with NaN where the right table has no match." }
      ],
      practice: {
        twoMark: [{ q: "Write syntax for an inner merge on ID.", a: "pd.merge(df1, df2, on=\"ID\", how=\"inner\")" }],
        fourMark: [{ q: "Compare inner and outer joins.", a: "Inner keeps only matching keys in both tables. Outer keeps all keys from both tables, padding missing values with NaN." }],
        eightMark: [{ q: "Explain DataFrame merging in pandas with inner, outer, left and right joins, including code examples.", a: "pd.merge() combines two DataFrames on a shared key column.\n\nimport pandas as pd\ndf1 = pd.DataFrame({\"ID\":[1,2,3], \"Name\":[\"shiva\",\"jai\",\"harsha\"]})\ndf2 = pd.DataFrame({\"ID\":[1,2,4], \"Marks\":[85,90,78]})\n\ninner = pd.merge(df1, df2, on=\"ID\", how=\"inner\")   # IDs 1, 2 only\nleft  = pd.merge(df1, df2, on=\"ID\", how=\"left\")    # all df1 rows, NaN where no match\nouter = pd.merge(df1, df2, on=\"ID\", how=\"outer\")   # all IDs from both\nright = pd.merge(df1, df2, on=\"ID\", how=\"right\")   # all df2 rows\n\nprint(inner)\n\nExpected inner output:\n   ID     Name  Marks\n0   1   shiva     85\n1   2     jai     90\n\nID 3 (harsha) appears only in df1, ID 4 appears only in df2; they show in outer/left/right accordingly." }],
        mcq: [{ q: "Which join keeps every row from the left table?", options: ["inner", "outer", "left", "right"], answer: "left", explanation: "A left join keeps all rows from the left table." }]
      },
      relatedSkills: ["pandas"],
      relatedTopics: ["ds-m4-t1"]
    }
  },
  "ds-m5-t1": {
    subject: "ds",
    moduleNumber: 5,
    moduleTitle: "Dimensionality Reduction",
    explanation: {
      definition: "Data visualization turns numbers into charts so patterns, trends and outliers become visible at a glance.",
      whyNeeded: "Humans grasp patterns faster from charts than from tables of numbers.",
      howItWorks: "Choose a chart type for the question (line for trends, scatter for relationships, box for distributions), plot with matplotlib/seaborn, then annotate and save.",
      realWorldExample: "A line chart of monthly sales shows which months grew or declined.",
      technicalExample: "plt.plot(df.index, df[\"sepal_length\"]); plt.show()",
      advantages: ["Quick insight", "Easy to share", "Reveals outliers"],
      limitations: ["Can mislead if axes are truncated", "Summary charts hide detail"],
      keyTerms: ["matplotlib", "seaborn", "line plot", "scatter", "box plot", "figure"],
      examDefinition: "Data visualization represents data graphically using charts such as line, scatter, histogram and box plots to reveal patterns and outliers.",
      faqs: [
        { q: "When use a scatter plot?", a: "Use a scatter plot to show the relationship between two numeric variables." },
        { q: "Which library is built on matplotlib?", a: "Seaborn is a statistical plotting library built on top of matplotlib." }
      ],
      practice: {
        twoMark: [{ q: "Name two Python plotting libraries.", a: "matplotlib and seaborn" }],
        fourMark: [{ q: "When use a box plot vs a histogram?", a: "A histogram shows the distribution of one variable. A box plot compares distributions across categories and shows outliers." }],
        eightMark: [{ q: "Explain data visualization in Python with matplotlib and seaborn, including chart selection and code examples.", a: "Choose the chart based on the question:\n- Line chart: trends over time\n- Scatter plot: relationship between two numeric variables\n- Histogram: distribution of one variable\n- Box plot: compare distributions across groups, show outliers\n- Pair plot: relationships across many variables\n\nimport matplotlib.pyplot as plt\nimport seaborn as sns\nimport pandas as pd\ndf = pd.DataFrame({\"Month\":[\"Jan\",\"Feb\",\"Mar\"], \"Sales\":[100,120,90]})\nsns.lineplot(data=df, x=\"Month\", y=\"Sales\", marker=\"o\")\nplt.title(\"Monthly Sales\")\nplt.show()\n\nExpected output: a line chart showing sales rising from Jan to Feb, then dropping in Mar. Seaborn adds attractive defaults; matplotlib provides the base plotting functions." }],
        mcq: [{ q: "Which plot shows the relationship between two numeric variables?", options: ["Histogram", "Scatter", "Box plot", "Bar"], answer: "Scatter", explanation: "A scatter plot shows how two numeric variables relate to each other." }]
      },
      relatedSkills: ["data-visualization", "matplotlib", "seaborn"],
      relatedTopics: ["ds-m5-t2", "ds-m5-t3"]
    }
  },
  "ds-m5-t2": {
    subject: "ds",
    moduleNumber: 5,
    moduleTitle: "Dimensionality Reduction",
    explanation: {
      definition: "Matplotlib is the base plotting library; Seaborn adds statistical charts and attractive defaults on top of it.",
      whyNeeded: "Different charts answer different questions: scatter for correlation, box for group comparison, histogram for distribution.",
      howItWorks: "Call plt.figure(), then plt.plot()/sns.scatterplot()/sns.boxplot(), add labels and titles, then plt.show() or savefig().",
      realWorldExample: "A Seaborn scatter plot of Iris sepal vs petal length, coloured by species, shows species clustering.",
      technicalExample: "sns.scatterplot(data=df, x=\"sepal_length\", y=\"petal_length\", hue=\"species\")",
      advantages: ["Beautiful defaults", "Statistical charts", "Integrates with pandas"],
      limitations: ["Seaborn needs matplotlib", "Large datasets can be slow"],
      keyTerms: ["plt.plot()", "sns.scatterplot()", "sns.boxplot()", "hue", "savefig()"],
      examDefinition: "Matplotlib provides basic plotting; Seaborn builds on it to create statistical charts such as scatter, box and pair plots.",
      faqs: [
        { q: "What does hue= do in Seaborn?", a: "It colours points by a categorical column, such as species." },
        { q: "How do you save a plot as PNG?", a: "Call plt.savefig(\"filename.png\", dpi=300) before plt.show()." }
      ],
      practice: {
        twoMark: [{ q: "Which function creates a scatter plot in Seaborn?", a: "sns.scatterplot()" }],
        fourMark: [{ q: "How do you add a title and save a plot?", a: "Use plt.title(\"Title\") then plt.savefig(\"file.png\", dpi=300)." }],
        eightMark: [{ q: "Explain matplotlib and seaborn plotting with code, including scatter, box, hue and saving figures.", a: "Matplotlib is the base plotting library. Seaborn builds on it with statistical charts and better defaults.\n\nimport matplotlib.pyplot as plt\nimport seaborn as sns\nimport pandas as pd\ndf = pd.DataFrame({\"Species\":[\"setosa\",\"setosa\",\"versicolor\"], \"Sepal\":[5.1,4.9,7.0], \"Petal\":[1.4,1.4,4.7]})\n\n# Scatter with hue (colour by category)\nsns.scatterplot(data=df, x=\"Sepal\", y=\"Petal\", hue=\"Species\")\nplt.title(\"Iris Sepal vs Petal\")\nplt.show()\n\n# Box plot\nsns.boxplot(data=df, x=\"Species\", y=\"Sepal\")\nplt.show()\n\n# Save as PNG\nplt.savefig(\"plot.png\", dpi=300)\n\nExpected output: a scatter plot with points coloured by species, and a box plot comparing sepal length across species. The saved PNG is print-quality at 300 DPI." }],
        mcq: [{ q: "Which function saves a figure to PNG?", options: ["plt.show()", "plt.savefig()", "plt.title()", "plt.plot()"], answer: "plt.savefig()", explanation: "plt.savefig() writes the figure to an image file." }]
      },
      relatedSkills: ["data-visualization", "matplotlib", "seaborn"],
      relatedTopics: ["ds-m5-t1", "ds-m5-t3"]
    }
  },
  "ds-m5-t3": {
    subject: "ds",
    moduleNumber: 5,
    moduleTitle: "Dimensionality Reduction",
    explanation: {
      definition: "Subplots place multiple charts in one figure; PNG export saves the figure at high resolution for reports.",
      whyNeeded: "Comparing several charts side by side is easier than opening separate windows, and reports need image files.",
      howItWorks: "Use plt.subplots(rows, cols) to create axes, plot on ax[0], ax[1], etc., then plt.tight_layout() and plt.savefig().",
      realWorldExample: "A two-panel figure with sales on top and expenses below, saved as a 300 DPI PNG.",
      technicalExample: "fig, ax = plt.subplots(2, 1); ax[0].plot(months, sales); fig.savefig(\"out.png\", dpi=300)",
      advantages: ["Side-by-side comparison", "Print-quality export", "One file for many charts"],
      limitations: ["More code than single plots", "Layout can crowd"],
      keyTerms: ["plt.subplots()", "tight_layout()", "savefig()", "DPI", "subplot"],
      examDefinition: "plt.subplots() creates multiple axes in one figure; savefig() exports the figure as an image file such as PNG.",
      faqs: [
        { q: "What does plt.subplots(2,1) return?", a: "A figure object and an array of two axes (top and bottom)." },
        { q: "What does dpi=300 mean?", a: "300 dots per inch - a print-quality resolution." }
      ],
      practice: {
        twoMark: [{ q: "Which function creates multiple axes in one figure?", a: "plt.subplots()" }],
        fourMark: [{ q: "How do you export a plot as a high-quality PNG?", a: "Call plt.tight_layout() then plt.savefig(\"file.png\", dpi=300)." }],
        eightMark: [{ q: "Explain subplots and figure export in matplotlib with code examples.", a: "plt.subplots() creates multiple axes in one figure for side-by-side comparison. savefig() exports the figure as an image file.\n\nimport matplotlib.pyplot as plt\nimport pandas as pd\nmonths = [\"Jan\",\"Feb\",\"Mar\"]\nsales = [100,120,90]\nexpenses = [60,70,65]\n\nfig, ax = plt.subplots(2, 1, figsize=(8,6))\nax[0].plot(months, sales, marker=\"o\")\nax[0].set_title(\"Monthly Sales\")\nax[1].plot(months, expenses, marker=\"s\", color=\"orange\")\nax[1].set_title(\"Monthly Expenses\")\nplt.tight_layout()\nplt.savefig(\"report.png\", dpi=300)\nplt.show()\n\nExpected output: a figure with two panels - sales on top, expenses below - saved as a 300 DPI PNG suitable for reports. tight_layout() prevents labels from being cut off." }],
        mcq: [{ q: "What does tight_layout() do?", options: ["Saves the figure", "Prevents label clipping", "Changes colours", "Adds a title"], answer: "Prevents label clipping", explanation: "tight_layout() adjusts spacing so labels and titles are not cut off." }]
      },
      relatedSkills: ["data-visualization", "matplotlib"],
      relatedTopics: ["ds-m5-t2"]
    }
  }
};

/* ---- CC topics derived from existing cloudComputing syllabus ---- */
var ccTopics = [
  { module: 1, id: "cc-m1-t1", title: "Cloud Computing: Concepts and Characteristics", periods: null },
  { module: 1, id: "cc-m1-t2", title: "Virtualization: Characteristics and Technologies", periods: null },
  { module: 2, id: "cc-m2-t1", title: "Cloud Models: NIST and Cloud Cube", periods: null },
  { module: 2, id: "cc-m2-t2", title: "Deployment Models: Public, Private, Hybrid, Community", periods: null },
  { module: 2, id: "cc-m2-t3", title: "Service Models: IaaS, PaaS, SaaS", periods: null },
  { module: 2, id: "cc-m2-t4", title: "Cloud Architecture Stack", periods: null },
  { module: 2, id: "cc-m2-t5", title: "Connecting to the Cloud: Jolicloud and Chromium OS", periods: null },
  { module: 3, id: "cc-m3-t1", title: "Cloud Services: IaaS, PaaS, SaaS Workloads", periods: null },
  { module: 3, id: "cc-m3-t2", title: "IDaaS and CaaS", periods: null },
  { module: 3, id: "cc-m3-t3", title: "Capacity Planning", periods: null },
  { module: 4, id: "cc-m4-t1", title: "PaaS Application Frameworks", periods: null },
  { module: 4, id: "cc-m4-t2", title: "Google App Engine", periods: null },
  { module: 4, id: "cc-m4-t3", title: "Microsoft Windows Azure Platform", periods: null },
  { module: 5, id: "cc-m5-t1", title: "Amazon Web Services (AWS)", periods: null },
  { module: 5, id: "cc-m5-t2", title: "Amazon EC2", periods: null },
  { module: 5, id: "cc-m5-t3", title: "Amazon Storage: S3, EBS, CloudFront", periods: null },
  { module: 5, id: "cc-m5-t4", title: "Amazon Database Services: SimpleDB, RDS", periods: null }
];

/* CC topic explanations */
var ccTopicDetails = {
  "cc-m1-t1": {
    subject: "cc",
    moduleNumber: 1,
    moduleTitle: "Fundamental Cloud Computing and Virtualization",
    explanation: {
      definition: "Cloud computing is the on-demand delivery of computing resources - servers, storage, databases, networking, software - over the internet, usually with pay-as-you-go pricing.",
      whyNeeded: "Organizations avoid buying and maintaining physical hardware; they rent capacity only when needed and scale up or down instantly.",
      howItWorks: "A cloud provider owns large data centres. Users connect over the internet, provision resources through a console or API, and pay for what they use.",
      realWorldExample: "A startup hosts its website on AWS instead of buying servers, paying only for the traffic it actually receives.",
      technicalExample: "Launch an EC2 instance, attach an S3 bucket, and access both over the internet without owning hardware.",
      advantages: ["No upfront hardware cost", "Elastic scalability", "Pay-per-use", "Global reach"],
      limitations: ["Internet dependency", "Vendor lock-in risk", "Shared security responsibility"],
      keyTerms: ["On-demand", "Pay-as-you-go", "Elasticity", "Multi-tenancy", "Broad network access"],
      examDefinition: "Cloud computing is the on-demand availability of computing resources over the internet, typically with pay-as-you-go pricing and elastic scaling.",
      faqs: [
        { q: "What is cloud computing?", a: "The on-demand delivery of IT resources over the internet with pay-as-you-go pricing." },
        { q: "Name two benefits of cloud computing.", a: "No upfront hardware cost and elastic scalability (scale up or down as needed)." }
      ],
      practice: {
        twoMark: [{ q: "Define cloud computing.", a: "On-demand delivery of computing resources over the internet with pay-as-you-go pricing." }],
        fourMark: [{ q: "List four characteristics of cloud computing.", a: "On-demand self-service, broad network access, resource pooling, rapid elasticity and measured service." }],
        eightMark: [{ q: "Explain cloud computing in detail: definition, characteristics, benefits, risks, and a real-world example.", a: "Cloud computing is the on-demand delivery of computing resources - servers, storage, databases, networking, software, analytics - over the internet, usually with pay-as-you-go pricing.\n\nKey characteristics (NIST):\n1. On-demand self-service: provision resources without human interaction.\n2. Broad network access: access over the internet from any device.\n3. Resource pooling: provider's resources serve multiple customers.\n4. Rapid elasticity: scale up or down quickly.\n5. Measured service: usage is monitored, controlled and billed.\n\nBenefits: no upfront hardware cost, elastic scalability, pay-per-use, global reach.\nRisks/challenges: internet dependency, vendor lock-in, shared security responsibility.\n\nReal-world example: a startup hosts its website on AWS. It launches an EC2 instance, attaches an S3 bucket for images, and pays only for the traffic and storage it actually uses - no need to buy servers upfront." }],
        mcq: [{ q: "Which pricing model is typical for cloud computing?", options: ["Pay-as-you-go", "Fixed annual only", "Perpetual license", "Cash on delivery"], answer: "Pay-as-you-go", explanation: "Cloud customers pay for the resources they actually consume." }]
      },
      relatedSkills: ["cloud-fundamentals"],
      relatedTopics: ["cc-m1-t2", "cc-m2-t3"]
    }
  },
  "cc-m1-t2": {
    subject: "cc",
    moduleNumber: 1,
    moduleTitle: "Fundamental Cloud Computing and Virtualization",
    explanation: {
      definition: "Virtualization creates a virtual version of hardware - CPU, memory, storage, network - so multiple virtual machines run on one physical machine.",
      whyNeeded: "It lets one server host many isolated workloads, improving hardware utilization and flexibility.",
      howItWorks: "A hypervisor sits between hardware and guest operating systems, allocating CPU, memory and disk to each virtual machine.",
      realWorldExample: "One physical server runs three virtual machines: one Linux web server, one Windows database, one testing sandbox.",
      technicalExample: "Hypervisors include Xen, VMware ESXi and Microsoft Hyper-V.",
      advantages: ["Better hardware use", "Isolation between VMs", "Fast provisioning", "Easy backup/migration"],
      limitations: ["Hypervisor overhead", "VM escape security risk", "Complexity"],
      keyTerms: ["Hypervisor", "Virtual machine", "Host", "Guest", "Xen", "VMware", "Hyper-V"],
      examDefinition: "Virtualization is the creation of virtual (rather than actual) versions of computing hardware, allowing multiple isolated operating systems to run on one physical machine.",
      faqs: [
        { q: "What is a hypervisor?", a: "Software that creates and manages virtual machines by sharing physical hardware among them." },
        { q: "Name three virtualization technologies from the syllabus.", a: "Xen, VMware and Microsoft Hyper-V." }
      ],
      practice: {
        twoMark: [{ q: "What is virtualization?", a: "Creating virtual versions of hardware so multiple operating systems run on one physical machine." }],
        fourMark: [{ q: "Name three virtualization technologies and their role.", a: "Xen, VMware and Hyper-V are hypervisors that manage virtual machines on physical hosts." }],
        eightMark: [{ q: "Explain virtualization in detail: hypervisors, types, characteristics, pros and cons, with examples from the syllabus.", a: "Virtualization creates a virtual (rather than actual) version of computing hardware - CPU, memory, storage, network - so multiple isolated operating systems can run on one physical machine.\n\nHow it works: a hypervisor sits between the physical hardware and the guest operating systems, allocating CPU, memory and disk to each virtual machine (VM).\n\nTypes of hypervisors:\n- Type 1 (bare-metal): runs directly on hardware. Examples: Xen, VMware ESXi, Microsoft Hyper-V.\n- Type 2 (hosted): runs on top of an operating system. Examples: VirtualBox, VMware Workstation.\n\nCharacteristics: isolation between VMs, hardware abstraction, encapsulation, hardware independence.\n\nPros: better hardware utilization, isolation, fast provisioning, easy backup and migration.\nCons: hypervisor overhead, VM escape security risk, increased complexity.\n\nSyllabus technologies: Xen, VMware and Hyper-V.\n\nReal-world example: one physical server runs three VMs - a Linux web server, a Windows database server, and a testing sandbox - all isolated from each other." }],
        mcq: [{ q: "Which of these is a hypervisor?", options: ["Xen", "Linux", "Windows", "MySQL"], answer: "Xen", explanation: "Xen is a virtualization hypervisor." }]
      },
      relatedSkills: ["virtualization"],
      relatedTopics: ["cc-m1-t1"]
    }
  },
  "cc-m2-t3": {
    subject: "cc",
    moduleNumber: 2,
    moduleTitle: "Understanding Cloud Models and Architectures",
    explanation: {
      definition: "Cloud service models define what the provider manages versus what the customer manages: IaaS (infrastructure), PaaS (platform), SaaS (software).",
      whyNeeded: "Different teams need different levels of control; service models let customers choose how much to manage themselves.",
      howItWorks: "IaaS provides virtual machines and storage (customer manages OS and apps). PaaS provides a development platform (customer manages code only). SaaS provides ready-to-use applications.",
      realWorldExample: "IaaS: AWS EC2. PaaS: Google App Engine. SaaS: Salesforce CRM.",
      technicalExample: "EC2 = IaaS (you manage the OS), App Engine = PaaS (you deploy code), Gmail = SaaS (you just use it).",
      advantages: ["Choice of control level", "Faster development with PaaS/SaaS", "No hardware purchase"],
      limitations: ["Shared responsibility model can confuse", "SaaS offers least customization"],
      keyTerms: ["IaaS", "PaaS", "SaaS", "shared responsibility", "provider", "customer"],
      examDefinition: "IaaS provides virtualized infrastructure, PaaS provides a development and deployment platform, and SaaS provides ready-to-use software over the internet.",
      faqs: [
        { q: "What does IaaS stand for?", a: "Infrastructure as a Service." },
        { q: "In PaaS, what does the customer manage?", a: "The application code and data; the provider manages the runtime, operating system and infrastructure." }
      ],
      practice: {
        twoMark: [{ q: "Expand IaaS, PaaS and SaaS.", a: "Infrastructure as a Service, Platform as a Service, Software as a Service." }],
        fourMark: [{ q: "Distinguish IaaS, PaaS and SaaS with one example each.", a: "IaaS: AWS EC2 (virtual machines). PaaS: Google App Engine (application platform). SaaS: Salesforce (ready CRM software)." }],
        eightMark: [{ q: "Explain cloud service models IaaS, PaaS and SaaS with examples, and the shared responsibility model.", a: "Cloud service models define what the provider manages versus what the customer manages:\n\n1. IaaS (Infrastructure as a Service): provider gives virtual machines, storage, networking. Customer manages OS, middleware, applications. Example: AWS EC2. You control the OS but the provider manages the physical hardware.\n\n2. PaaS (Platform as a Service): provider gives a development and deployment platform. Customer manages only the application code and data. Example: Google App Engine. You deploy code; the provider manages runtime, OS and infrastructure.\n\n3. SaaS (Software as a Service): provider gives ready-to-use applications. Customer only configures and uses them. Example: Salesforce CRM, Gmail.\n\nShared responsibility model: the provider secures the cloud infrastructure (physical, hardware, virtualization); the customer secures what they put in the cloud (data, identities, configurations, applications).\n\nPros: choice of control level, faster development with PaaS/SaaS, no hardware purchase.\nCons: shared responsibility can be confusing, SaaS offers least customization." }],
        mcq: [{ q: "Which model gives the customer the least control?", options: ["IaaS", "PaaS", "SaaS", "All equal"], answer: "SaaS", explanation: "SaaS provides a complete application; the customer only configures and uses it." }]
      },
      relatedSkills: ["cloud-fundamentals"],
      relatedTopics: ["cc-m2-t1", "cc-m2-t2"]
    }
  },
  "cc-m2-t1": {
    subject: "cc",
    moduleNumber: 2,
    moduleTitle: "Understanding Cloud Models and Architectures",
    explanation: {
      definition: "Cloud models describe how cloud computing is organised and understood. The NIST model defines five essential characteristics, three service models and four deployment models. The Cloud Cube model adds dimensions such as ownership, location and service type.",
      whyNeeded: "Organisations need a shared mental model to compare clouds, choose deployment types and understand responsibility boundaries.",
      howItWorks: "The NIST model treats cloud as a stack of characteristics, service models and deployment models. The Cloud Cube visualises clouds along internal/external, proprietary/open and outsourced/insourced axes.",
      realWorldExample: "A company uses the NIST model to decide between public cloud (shared) and private cloud (dedicated) based on compliance needs.",
      technicalExample: "NIST characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.",
      advantages: ["Common vocabulary", "Helps compare providers", "Clarifies responsibility"],
      limitations: ["Abstract model, not a product", "Does not cover every vendor detail"],
      keyTerms: ["NIST model", "Cloud Cube", "service models", "deployment models", "characteristics"],
      examDefinition: "The NIST cloud model defines cloud computing through five characteristics, three service models (IaaS, PaaS, SaaS) and four deployment models (public, private, hybrid, community).",
      faqs: [
        { q: "What does NIST stand for?", a: "National Institute of Standards and Technology." },
        { q: "What are the four NIST deployment models?", a: "Public, private, hybrid and community cloud." }
      ],
      practice: {
        twoMark: [{ q: "What is the NIST cloud model?", a: "A reference model that defines cloud computing through characteristics, service models and deployment models." }],
        fourMark: [{ q: "Describe the Cloud Cube model.", a: "The Cloud Cube model visualises cloud options along dimensions such as ownership, location (internal/external) and service type (proprietary/open)." }],
        eightMark: [{ q: "Explain the NIST model of cloud computing with its characteristics, service and deployment models.", a: "The NIST model defines cloud computing as a model for enabling ubiquitous, convenient, on-demand network access to a shared pool of configurable computing resources.\n\nFive characteristics:\n1. On-demand self-service\n2. Broad network access\n3. Resource pooling\n4. Rapid elasticity\n5. Measured service\n\nThree service models: IaaS, PaaS, SaaS.\nFour deployment models: public, private, hybrid, community cloud.\n\nTogether these give a complete picture of what cloud computing is and how it can be deployed." }],
        mcq: [{ q: "Which organisation published the NIST cloud model?", options: ["NIST", "ISO", "IEEE", "AWS"], answer: "NIST", explanation: "The model is published by the US National Institute of Standards and Technology." }]
      },
      relatedSkills: ["cloud-fundamentals"],
      relatedTopics: ["cc-m2-t2", "cc-m2-t3"]
    }
  },
  "cc-m2-t2": {
    subject: "cc",
    moduleNumber: 2,
    moduleTitle: "Understanding Cloud Models and Architectures",
    explanation: {
      definition: "Deployment models define who owns and who can use cloud infrastructure: public cloud is shared over the internet, private cloud is dedicated to one organisation, hybrid mixes both, and community cloud serves a group with common concerns.",
      whyNeeded: "Different workloads have different security, compliance and cost needs; the deployment model determines where data lives and who manages it.",
      howItWorks: "A public cloud provider shares resources among many customers. A private cloud serves a single organisation, on-premises or hosted. Hybrid connects public and private. Community cloud is shared by organisations with similar goals.",
      realWorldExample: "A bank runs core banking on a private cloud for compliance, while using public cloud for customer-facing web apps.",
      technicalExample: "Public: AWS EC2 shared instances. Private: VMware vSphere on company hardware. Hybrid: Azure Arc linking on-prem and cloud.",
      advantages: ["Public: low cost, elastic", "Private: full control", "Hybrid: best of both", "Community: shared compliance"],
      limitations: ["Public: less control", "Private: higher cost", "Hybrid: complex integration"],
      keyTerms: ["Public cloud", "Private cloud", "Hybrid cloud", "Community cloud", "deployment model"],
      examDefinition: "Cloud deployment models are public (shared), private (dedicated), hybrid (mixed) and community (shared by organisations with common concerns).",
      faqs: [
        { q: "What is a private cloud?", a: "Cloud infrastructure dedicated to a single organisation, which may be on-premises or hosted." },
        { q: "When choose hybrid cloud?", a: "When some workloads must stay on-premises for compliance while others benefit from public-cloud scale." }
      ],
      practice: {
        twoMark: [{ q: "Name the four cloud deployment models.", a: "Public, private, hybrid and community cloud." }],
        fourMark: [{ q: "Distinguish public and private cloud.", a: "Public cloud is shared by many customers over the internet. Private cloud is dedicated to one organisation and offers more control." }],
        eightMark: [{ q: "Compare public, private, hybrid and community deployment models with examples and trade-offs.", a: "Public cloud: resources shared over the internet, e.g. AWS, Azure. Low cost, elastic, but less control. Private cloud: dedicated to one organisation, e.g. VMware on-premises. High control and security, higher cost. Hybrid cloud: combines public and private, e.g. sensitive data on-premises, burst workloads to public cloud. Complex to manage but flexible. Community cloud: shared by organisations with common concerns, e.g. a group of universities. Shared cost and compliance, limited to the community." }],
        mcq: [{ q: "Which deployment model is dedicated to a single organisation?", options: ["Public", "Private", "Hybrid", "Community"], answer: "Private", explanation: "A private cloud serves one organisation only." }]
      },
      relatedSkills: ["cloud-fundamentals", "networking"],
      relatedTopics: ["cc-m2-t1", "cc-m2-t3"]
    }
  },
  "cc-m2-t3": {
    subject: "cc",
    moduleNumber: 2,
    moduleTitle: "Understanding Cloud Models and Architectures",
    explanation: {
      definition: "Cloud service models define what the provider manages versus what the customer manages: IaaS (infrastructure), PaaS (platform), SaaS (software).",
      whyNeeded: "Different teams need different levels of control; service models let customers choose how much to manage themselves.",
      howItWorks: "IaaS provides virtual machines and storage (customer manages OS and apps). PaaS provides a development platform (customer manages code only). SaaS provides ready-to-use applications.",
      realWorldExample: "IaaS: AWS EC2. PaaS: Google App Engine. SaaS: Salesforce CRM.",
      technicalExample: "EC2 = IaaS (you manage the OS), App Engine = PaaS (you deploy code), Gmail = SaaS (you just use it).",
      advantages: ["Choice of control level", "Faster development with PaaS/SaaS", "No hardware purchase"],
      limitations: ["Shared responsibility model can confuse", "SaaS offers least customization"],
      keyTerms: ["IaaS", "PaaS", "SaaS", "shared responsibility", "provider", "customer"],
      examDefinition: "IaaS provides virtualized infrastructure, PaaS provides a development and deployment platform, and SaaS provides ready-to-use software over the internet.",
      faqs: [
        { q: "What does IaaS stand for?", a: "Infrastructure as a Service." },
        { q: "In PaaS, what does the customer manage?", a: "The application code and data; the provider manages the runtime, operating system and infrastructure." }
      ],
      practice: {
        twoMark: [{ q: "Expand IaaS, PaaS and SaaS.", a: "Infrastructure as a Service, Platform as a Service, Software as a Service." }],
        fourMark: [{ q: "Distinguish IaaS, PaaS and SaaS with one example each.", a: "IaaS: AWS EC2 (virtual machines). PaaS: Google App Engine (application platform). SaaS: Salesforce (ready CRM software)." }],
        eightMark: [{ q: "Explain cloud service models IaaS, PaaS and SaaS with examples, and the shared responsibility model.", a: "Cloud service models define what the provider manages versus what the customer manages:\n\n1. IaaS (Infrastructure as a Service): provider gives virtual machines, storage, networking. Customer manages OS, middleware, applications. Example: AWS EC2. You control the OS but the provider manages the physical hardware.\n\n2. PaaS (Platform as a Service): provider gives a development and deployment platform. Customer manages only the application code and data. Example: Google App Engine. You deploy code; the provider manages runtime, OS and infrastructure.\n\n3. SaaS (Software as a Service): provider gives ready-to-use applications. Customer only configures and uses them. Example: Salesforce CRM, Gmail.\n\nShared responsibility model: the provider secures the cloud infrastructure (physical, hardware, virtualization); the customer secures what they put in the cloud (data, identities, configurations, applications).\n\nPros: choice of control level, faster development with PaaS/SaaS, no hardware purchase.\nCons: shared responsibility can be confusing, SaaS offers least customization." }],
        mcq: [{ q: "Which model gives the customer the least control?", options: ["IaaS", "PaaS", "SaaS", "All equal"], answer: "SaaS", explanation: "SaaS provides a complete application; the customer only configures and uses it." }]
      },
      relatedSkills: ["cloud-fundamentals"],
      relatedTopics: ["cc-m2-t1", "cc-m2-t2"]
    }
  },
  "cc-m2-t4": {
    subject: "cc",
    moduleNumber: 2,
    moduleTitle: "Understanding Cloud Models and Architectures",
    explanation: {
      definition: "Cloud architecture is the stack of components that makes cloud computing work: infrastructure, platforms, virtual appliances, communication protocols and applications, designed for composability.",
      whyNeeded: "A clear architecture lets teams build scalable, reliable systems and understand how layers depend on each other.",
      howItWorks: "The cloud stack runs from physical infrastructure up through virtualisation, platform services and applications, with APIs and protocols connecting each layer.",
      realWorldExample: "A web app runs on virtual servers, uses a managed database, and is delivered through a browser.",
      technicalExample: "Layers: hardware, virtualisation, infrastructure, platform, application, connected by REST/HTTP protocols.",
      advantages: ["Layered design", "Replaceable components", "Scalable by layer"],
      limitations: ["Complexity across layers", "Vendor-specific stacks vary"],
      keyTerms: ["cloud stack", "composability", "virtual appliances", "communication protocols", "applications"],
      examDefinition: "Cloud architecture explores the cloud computing stack - composability, infrastructure, platforms, virtual appliances, communication protocols and applications.",
      faqs: [
        { q: "What is composability in cloud?", a: "The ability to combine independent cloud services and components to build larger systems." },
        { q: "What sits at the top of the cloud stack?", a: "Applications that end users interact with." }
      ],
      practice: {
        twoMark: [{ q: "What is cloud architecture?", a: "The stack of components - infrastructure, platforms, virtual appliances, protocols and applications - that makes cloud computing work." }],
        fourMark: [{ q: "Name the layers of the cloud computing stack.", a: "Infrastructure, platforms, virtual appliances, communication protocols and applications." }],
        eightMark: [{ q: "Explain the cloud computing stack and composability with an example.", a: "The cloud computing stack is organised in layers from bottom to top: hardware infrastructure, virtualisation layer, cloud infrastructure, platforms, virtual appliances, communication protocols, and applications. Composability means these layers can be combined like building blocks." }],
        mcq: [{ q: "Which layer provides end-user software?", options: ["Infrastructure", "Platform", "Applications", "Protocols"], answer: "Applications", explanation: "The application layer is the top of the cloud stack and is what users interact with." }]
      },
      relatedSkills: ["cloud-fundamentals", "networking"],
      relatedTopics: ["cc-m2-t1", "cc-m2-t3"]
    }
  },
  "cc-m2-t5": {
    subject: "cc",
    moduleNumber: 2,
    moduleTitle: "Understanding Cloud Models and Architectures",
    explanation: {
      definition: "Connecting to the cloud means accessing cloud services through a network. Browser-based operating systems such as Jolicloud Netbook OS and Chromium OS treat the browser itself as the operating system.",
      whyNeeded: "Users need simple, low-cost devices that can reach cloud applications without installing full desktop software.",
      howItWorks: "A lightweight OS boots quickly and runs a browser; all applications and data live in the cloud, accessed through web interfaces.",
      realWorldExample: "A student uses a Chromebook to access Google Docs, email and cloud storage without installing desktop apps.",
      technicalExample: "Chromium OS boots to the Chrome browser, where web apps replace traditional desktop programs.",
      advantages: ["Low hardware cost", "Fast boot", "Simple management", "Cloud-native"],
      limitations: ["Needs internet", "Limited offline use", "Less local control"],
      keyTerms: ["browser as OS", "Jolicloud", "Chromium OS", "cloud client", "web application"],
      examDefinition: "Connecting to the cloud uses browser-based operating systems such as Jolicloud Netbook OS and Chromium OS, where the browser acts as the operating system and applications run in the cloud.",
      faqs: [
        { q: "What is Chromium OS?", a: "An open-source operating system built around the Chrome browser, where web applications are the primary interface." },
        { q: "Does a browser-based OS work offline?", a: "Limitedly; most apps and data require an internet connection." }
      ],
      practice: {
        twoMark: [{ q: "What is meant by 'the browser as an operating system'?", a: "The browser is the main interface; applications and data run in the cloud rather than on the local device." }],
        fourMark: [{ q: "Compare Chromium OS with a traditional desktop OS.", a: "A traditional OS installs programs locally and stores files on disk. Chromium OS runs web apps and stores data in the cloud, needing less local hardware." }],
        eightMark: [{ q: "Explain how browser-based operating systems such as Jolicloud and Chromium OS connect users to the cloud.", a: "Browser-based operating systems such as Jolicloud Netbook OS and Chromium OS treat the web browser as the operating system. Instead of installing desktop software, users run web applications. Data is stored in cloud services, and the device boots quickly with minimal local software.\n\nHow it works: the OS loads a browser; the user logs into cloud services (email, documents, storage); all processing happens on cloud servers.\n\nPros: cheap hardware, fast boot, easy updates, cloud-native. Cons: depends on internet, limited offline capability, less local control.\n\nExample: a student uses a Chromebook to write documents in Google Docs and save them to Google Drive, with nothing installed locally." }],
        mcq: [{ q: "Which OS treats the browser as the operating system?", options: ["Windows", "Chromium OS", "Linux kernel", "macOS"], answer: "Chromium OS", explanation: "Chromium OS is built around the Chrome browser as the primary interface." }]
      },
      relatedSkills: ["cloud-fundamentals", "networking"],
      relatedTopics: ["cc-m2-t4"]
    }
  },
  "cc-m3-t1": {
    subject: "cc",
    moduleNumber: 3,
    moduleTitle: "Understanding Cloud Services, Applications and Capacity Planning",
    explanation: {
      definition: "Cloud services and applications are workloads delivered as a service: IaaS workloads run on virtual infrastructure, PaaS hosts development platforms, and SaaS delivers ready applications such as CRM.",
      whyNeeded: "Businesses consume computing as a service rather than buying and operating their own data centres.",
      howItWorks: "A provider runs the underlying hardware and software; customers access services over the internet and pay for usage. IaaS gives raw infrastructure, PaaS gives a platform, SaaS gives complete applications.",
      realWorldExample: "A sales team uses Salesforce (SaaS) for CRM while developers run code on AWS Elastic Beanstalk (PaaS).",
      technicalExample: "IaaS workloads include virtual machines, pods and storage. SaaS examples include Salesforce CRM and Open SaaS.",
      advantages: ["No hardware to manage", "Pay for usage", "Accessible from anywhere"],
      limitations: ["Provider dependency", "Less customization at SaaS level"],
      keyTerms: ["IaaS workloads", "PaaS", "SaaS", "Open SaaS", "SOA", "CRM"],
      examDefinition: "Cloud services include IaaS workloads, PaaS platforms and SaaS applications such as Salesforce CRM, delivered over the internet.",
      faqs: [
        { q: "What is Open SaaS?", a: "SaaS built on open-source or open-standards components, allowing more transparency and portability." },
        { q: "What is SOA?", a: "Service-Oriented Architecture, a design approach where applications are built from reusable services." }
      ],
      practice: {
        twoMark: [{ q: "Name the three cloud service models.", a: "IaaS, PaaS and SaaS." }],
        fourMark: [{ q: "Give one example of a SaaS application.", a: "Salesforce CRM is a ready-to-use SaaS application for customer relationship management." }],
        eightMark: [{ q: "Explain cloud services and applications including IaaS workloads, PaaS, SaaS, Open SaaS and SOA.", a: "Cloud services deliver computing as a service:\n\n1. IaaS workloads: virtual machines, storage, pods and raw infrastructure. Example: AWS EC2.\n2. PaaS: a development and deployment platform. Example: Google App Engine.\n3. SaaS: complete ready-to-use applications. Example: Salesforce CRM.\n\nOpen SaaS uses open-source or standards-based components. SOA (Service-Oriented Architecture) builds applications from reusable network services.\n\nBusinesses benefit from no upfront hardware, pay-per-use and access from anywhere, while accepting some provider dependency." }],
        mcq: [{ q: "Which service model delivers a complete ready-to-use application?", options: ["IaaS", "PaaS", "SaaS", "IDaaS"], answer: "SaaS", explanation: "SaaS delivers complete applications over the internet." }]
      },
      relatedSkills: ["cloud-fundamentals"],
      relatedTopics: ["cc-m2-t3", "cc-m3-t2"]
    }
  },
  "cc-m3-t2": {
    subject: "cc",
    moduleNumber: 3,
    moduleTitle: "Understanding Cloud Services, Applications and Capacity Planning",
    explanation: {
      definition: "Identity as a Service (IDaaS) provides identity and access management from the cloud. Compliance as a Service (CaaS) delivers compliance controls and reporting as a service.",
      whyNeeded: "Managing users, passwords and regulatory compliance across many cloud services is complex; IDaaS and CaaS centralise it.",
      howItWorks: "IDaaS offers single sign-on, multi-factor authentication and user lifecycle management. CaaS provides audit trails, policy enforcement and compliance reporting as cloud services.",
      realWorldExample: "Employees log into many cloud apps with one corporate identity through IDaaS; the compliance team generates reports through CaaS.",
      technicalExample: "IDaaS handles identity, networked identity service classes and codes of conduct. CaaS covers compliance as a service.",
      advantages: ["Centralised identity", "Simpler audits", "Shared compliance controls"],
      limitations: ["Single point of failure if misconfigured", "Trust required in provider"],
      keyTerms: ["IDaaS", "CaaS", "identity", "networked identity service", "compliance"],
      examDefinition: "IDaaS provides cloud-based identity and access management; CaaS provides compliance controls and reporting as a cloud service.",
      faqs: [
        { q: "What does IDaaS stand for?", a: "Identity as a Service." },
        { q: "What does CaaS stand for?", a: "Compliance as a Service." }
      ],
      practice: {
        twoMark: [{ q: "What is IDaaS?", a: "Identity and access management delivered as a cloud service, including single sign-on and user lifecycle management." }],
        fourMark: [{ q: "What is Compliance as a Service?", a: "Compliance controls, audit trails and policy enforcement delivered through the cloud rather than on-premises tools." }],
        eightMark: [{ q: "Explain IDaaS and CaaS with their purpose, features and benefits.", a: "IDaaS (Identity as a Service) manages digital identities in the cloud: single sign-on, multi-factor authentication, user provisioning and identity system codes of conduct. It lets organisations manage access to many cloud apps from one place.\n\nCaaS (Compliance as a Service) delivers compliance capabilities as a cloud service: regulatory reporting, audit trails, policy enforcement and interoperability between identity systems.\n\nBenefits: centralised identity, simpler audits, shared compliance controls, reduced on-premises infrastructure.\n\nRisks: dependence on the identity provider and the need to trust them with sensitive identity data." }],
        mcq: [{ q: "What does IDaaS primarily manage?", options: ["Storage", "Identity and access", "Compute", "Network"], answer: "Identity and access", explanation: "IDaaS is Identity as a Service, focused on identity and access management." }]
      },
      relatedSkills: ["cloud-security", "cloud-fundamentals"],
      relatedTopics: ["cc-m2-t3", "cc-m3-t1"]
    }
  },
  "cc-m3-t3": {
    subject: "cc",
    moduleNumber: 3,
    moduleTitle: "Understanding Cloud Services, Applications and Capacity Planning",
    explanation: {
      definition: "Capacity planning defines baseline metrics and resource ceilings so cloud systems can handle expected load without over-provisioning or running out of capacity.",
      whyNeeded: "Cloud resources are elastic but not infinite; planning prevents performance problems and uncontrolled costs.",
      howItWorks: "Measure current usage (baseline), track system metrics, run load tests, set resource ceilings, and choose server and instance types that meet demand with headroom.",
      realWorldExample: "An e-commerce site plans capacity for a sale by load-testing and provisioning extra instances ahead of traffic spikes.",
      technicalExample: "Baseline measurements, system metrics, load testing, resource ceilings, server and instance types, network capacity and scaling.",
      advantages: ["Avoids over-provisioning", "Prevents outages", "Controls cost"],
      limitations: ["Forecasts can be wrong", "Workloads change over time"],
      keyTerms: ["baseline", "metrics", "load testing", "resource ceilings", "instance types", "network capacity"],
      examDefinition: "Capacity planning defines baseline and metrics (baseline measurements, system metrics, load testing, resource ceilings, server and instance types) and plans network capacity and scaling.",
      faqs: [
        { q: "What is a baseline in capacity planning?", a: "The current measured level of resource usage, used as the starting point for forecasting." },
        { q: "Why is load testing used?", a: "To check how the system behaves under expected and peak demand before going live." }
      ],
      practice: {
        twoMark: [{ q: "What is capacity planning?", a: "Defining baseline metrics and resource needs so cloud systems can handle load without over-provisioning." }],
        fourMark: [{ q: "Name two capacity-planning activities.", a: "Load testing and setting resource ceilings (or measuring baseline usage and choosing instance types)." }],
        eightMark: [{ q: "Explain capacity planning in cloud: baseline, metrics, load testing, resource ceilings and scaling.", a: "Capacity planning ensures cloud systems can handle demand efficiently:\n\n1. Baseline measurements: record current CPU, memory, storage and network usage.\n2. System metrics: monitor ongoing performance indicators.\n3. Load testing: simulate expected and peak traffic to find limits.\n4. Resource ceilings: set maximum usage thresholds before performance degrades.\n5. Server and instance types: choose the right sizes for the workload.\n6. Network capacity and scaling: ensure network bandwidth and auto-scaling rules can handle growth.\n\nGood planning avoids both over-provisioning (wasted cost) and under-provisioning (outages)." }],
        mcq: [{ q: "What is the purpose of load testing in capacity planning?", options: ["Find system limits under demand", "Delete old data", "Install updates", "Change passwords"], answer: "Find system limits under demand", explanation: "Load testing reveals how the system behaves under expected and peak load." }]
      },
      relatedSkills: ["cloud-fundamentals", "networking"],
      relatedTopics: ["cc-m3-t1", "cc-m5-t2"]
    }
  },
  "cc-m4-t1": {
    subject: "cc",
    moduleNumber: 4,
    moduleTitle: "Exploring Platform as a Service (PaaS)",
    explanation: {
      definition: "PaaS application frameworks provide pre-built platforms for developing and running applications: Drupal, Eccentex AppBase 3.0, LongJump, Squarespace, WaveMaker and Wolf Frameworks.",
      whyNeeded: "Developers can focus on application logic instead of configuring servers, runtimes and middleware.",
      howItWorks: "A PaaS framework supplies the runtime, database and tools; developers upload code and the platform runs it. Each framework targets different kinds of applications.",
      realWorldExample: "A small business builds a website on Squarespace without managing any server.",
      technicalExample: "Frameworks include Drupal, Eccentex AppBase 3.0, LongJump, Squarespace, WaveMaker and Wolf Frameworks.",
      advantages: ["Fast development", "No server management", "Built-in services"],
      limitations: ["Framework lock-in", "Less low-level control"],
      keyTerms: ["PaaS framework", "Drupal", "Squarespace", "WaveMaker", "Wolf Frameworks"],
      examDefinition: "PaaS application frameworks include Drupal, Eccentex AppBase 3.0, LongJump, Squarespace, WaveMaker and Wolf Frameworks.",
      faqs: [
        { q: "What is a PaaS application framework?", a: "A pre-built platform for developing and running applications without managing the underlying infrastructure." },
        { q: "Name two PaaS frameworks from the syllabus.", a: "Drupal and Squarespace (any two from the syllabus list)." }
      ],
      practice: {
        twoMark: [{ q: "What is a PaaS application framework?", a: "A pre-built development and runtime platform for applications, such as Drupal or Squarespace." }],
        fourMark: [{ q: "List three PaaS frameworks from the syllabus.", a: "Drupal, Eccentex AppBase 3.0, LongJump (any three from the syllabus list)." }],
        eightMark: [{ q: "Explain PaaS application frameworks from the syllabus and their role in cloud development.", a: "PaaS application frameworks provide ready-made platforms so developers do not have to configure servers, runtimes or middleware. The syllabus lists: Drupal (content management), Eccentex AppBase 3.0 (business applications), LongJump (rapid application development), Squarespace (websites), WaveMaker (web/mobile apps) and Wolf Frameworks.\n\nEach framework offers templates, tools and services for a particular kind of application. Developers write application code and configure behaviour; the framework handles hosting, scaling and runtime.\n\nBenefits: faster development, no server management, built-in services. Drawback: the application may be tied to that framework (lock-in)." }],
        mcq: [{ q: "Which of these is a PaaS framework from the syllabus?", options: ["Drupal", "Linux", "MySQL", "Git"], answer: "Drupal", explanation: "Drupal is listed in the syllabus as a PaaS application framework." }]
      },
      relatedSkills: ["cloud-fundamentals"],
      relatedTopics: ["cc-m2-t3", "cc-m4-t2"]
    }
  },
  "cc-m4-t2": {
    subject: "cc",
    moduleNumber: 4,
    moduleTitle: "Exploring Platform as a Service (PaaS)",
    explanation: {
      definition: "Google App Engine is Google's PaaS offering. Exploring it involves surveying the Google application portfolio, using the Google Toolkit and building applications on App Engine.",
      whyNeeded: "App Engine lets developers deploy code without managing servers, scaling automatically with Google's infrastructure.",
      howItWorks: "Developers write applications in supported languages, upload them to App Engine, and Google runs and scales them. The Google Toolkit helps build and test locally.",
      realWorldExample: "A startup hosts its web application on Google App Engine, letting Google handle servers and scaling.",
      technicalExample: "Survey the Google application portfolio, use the Google Toolkit, and work with Google App Engine.",
      advantages: ["No server management", "Automatic scaling", "Google infrastructure"],
      limitations: ["Google ecosystem dependence", "Language and runtime limits"],
      keyTerms: ["Google App Engine", "Google Toolkit", "application portfolio", "PaaS"],
      examDefinition: "Exploring PaaS using Google Web Services means surveying the Google application portfolio, using the Google Toolkit and working with Google App Engine.",
      faqs: [
        { q: "What is Google App Engine?", a: "Google's Platform as a Service for building and hosting web applications on Google's infrastructure." },
        { q: "Does App Engine require managing servers?", a: "No; Google manages the servers and scaling automatically." }
      ],
      practice: {
        twoMark: [{ q: "What is Google App Engine?", a: "Google's PaaS for building and hosting applications without managing servers." }],
        fourMark: [{ q: "What is the Google Toolkit used for?", a: "Building and testing applications locally before deploying them to Google App Engine." }],
        eightMark: [{ q: "Explain exploring PaaS using Google Web Services: the Google application portfolio, the Google Toolkit and Google App Engine.", a: "Exploring PaaS using Google Web Services involves three parts:\n\n1. Surveying the Google application portfolio: understanding the range of Google cloud applications and services available.\n2. The Google Toolkit: tools for building, testing and debugging applications locally before cloud deployment.\n3. Google App Engine: Google's PaaS where developers upload application code and Google runs and scales it on its infrastructure.\n\nA developer writes an app, tests it with the Google Toolkit, then deploys it to App Engine. Google handles servers, operating systems, scaling and availability.\n\nBenefits: no server management, automatic scaling, reliable Google infrastructure. Drawbacks: dependence on the Google ecosystem and supported languages/runtimes." }],
        mcq: [{ q: "What does Google App Engine manage for the developer?", options: ["Servers and scaling", "Only databases", "Only front-end code", "Only passwords"], answer: "Servers and scaling", explanation: "App Engine is a PaaS; Google manages servers, runtime and scaling." }]
      },
      relatedSkills: ["cloud-fundamentals"],
      relatedTopics: ["cc-m2-t3", "cc-m4-t1"]
    }
  },
  "cc-m4-t3": {
    subject: "cc",
    moduleNumber: 4,
    moduleTitle: "Exploring Platform as a Service (PaaS)",
    explanation: {
      definition: "Microsoft Windows Azure Platform is Microsoft's cloud platform. Exploring it means learning Microsoft cloud services and defining the Windows Azure Platform, including Windows Live essentials and mobile services.",
      whyNeeded: "Azure is a major enterprise cloud platform; understanding it broadens cloud career options.",
      howItWorks: "Microsoft cloud services provide compute, storage and networking on Azure. Windows Live provided consumer services (essentials, home and mobile) that integrated with the platform.",
      realWorldExample: "A company runs its business applications on Azure virtual machines and uses Azure storage for backups.",
      technicalExample: "Exploring Microsoft cloud services and defining the Windows Azure Platform.",
      advantages: ["Enterprise integration", "Wide service range", "Hybrid cloud support"],
      limitations: ["Complex pricing", "Learning curve"],
      keyTerms: ["Windows Azure Platform", "Microsoft cloud services", "Windows Live", "Azure"],
      examDefinition: "Exploring PaaS using Microsoft Cloud Services means exploring Microsoft cloud services and defining the Windows Azure Platform, including Windows Live (Essentials, Home and for Mobile).",
      faqs: [
        { q: "What is the Windows Azure Platform?", a: "Microsoft's cloud computing platform, now known as Microsoft Azure." },
        { q: "What was Windows Live?", a: "Microsoft's consumer online services (Essentials, Home, for Mobile) integrated with its cloud platform." }
      ],
      practice: {
        twoMark: [{ q: "What is the Windows Azure Platform?", a: "Microsoft's cloud computing platform, providing compute, storage and networking services." }],
        fourMark: [{ q: "What does exploring Microsoft cloud services involve?", a: "Learning the cloud services Microsoft offers and understanding the Windows Azure Platform definition." }],
        eightMark: [{ q: "Explain exploring PaaS using Microsoft Cloud Services and the Windows Azure Platform.", a: "Exploring PaaS using Microsoft Cloud Services covers:\n\n1. Microsoft cloud services: the range of services Microsoft provides for computing, storage, networking and applications in the cloud.\n2. Windows Azure Platform: Microsoft's cloud platform (now Azure), which provides PaaS capabilities for building and hosting applications.\n3. Windows Live: Microsoft's consumer services - Essentials, Home and for Mobile - which integrated with the platform.\n\nA developer can build an application on Azure, using Azure's PaaS services to host code, store data and manage users, without managing physical servers.\n\nBenefits: strong enterprise integration, wide service range, hybrid cloud options. Drawbacks: complex pricing and a learning curve." }],
        mcq: [{ q: "Which company provides the Windows Azure Platform?", options: ["Microsoft", "Google", "Amazon", "IBM"], answer: "Microsoft", explanation: "Windows Azure is Microsoft's cloud platform." }]
      },
      relatedSkills: ["cloud-fundamentals"],
      relatedTopics: ["cc-m2-t3", "cc-m4-t2"]
    }
  },
  "cc-m5-t1": {
    subject: "cc",
    moduleNumber: 5,
    moduleTitle: "Exploring Infrastructure as a Service (IaaS)",
    explanation: {
      definition: "Amazon Web Services (AWS) is a major IaaS cloud provider. Understanding AWS means learning its components and services, such as compute, storage, database and networking.",
      whyNeeded: "AWS is the most widely adopted cloud platform; its services are used by startups and enterprises worldwide.",
      howItWorks: "AWS offers on-demand computing resources over the internet. Customers provision services such as EC2 (compute) and S3 (storage) through a console or API and pay for what they use.",
      realWorldExample: "A company hosts its entire application on AWS, using EC2 for servers and S3 for file storage.",
      technicalExample: "AWS components and services including compute, storage, database and networking offerings.",
      advantages: ["Broad service range", "Global regions", "Mature ecosystem"],
      limitations: ["Complex pricing", "Steep learning curve"],
      keyTerms: ["AWS", "Amazon Web Services", "components", "services", "IaaS"],
      examDefinition: "Understanding Amazon Web Services means learning AWS components and services.",
      faqs: [
        { q: "What does AWS stand for?", a: "Amazon Web Services." },
        { q: "Is AWS an IaaS provider?", a: "Yes, AWS provides infrastructure as a service along with PaaS and SaaS offerings." }
      ],
      practice: {
        twoMark: [{ q: "What is AWS?", a: "Amazon Web Services, a leading cloud computing platform offering IaaS, PaaS and SaaS services." }],
        fourMark: [{ q: "Name two AWS service categories.", a: "Compute (e.g. EC2) and storage (e.g. S3)." }],
        eightMark: [{ q: "Explain Amazon Web Services and its role as an IaaS provider.", a: "Amazon Web Services (AWS) is a comprehensive cloud computing platform from Amazon. As an IaaS provider, it offers virtualised infrastructure - servers, storage, networking and databases - over the internet.\n\nKey AWS components and services include compute (EC2), storage (S3, EBS), databases (RDS, SimpleDB), networking (VPC) and management tools. Customers provision resources on demand through the AWS console or APIs and pay only for what they use.\n\nBenefits: a vast range of services, global regions, a mature ecosystem and community. Drawbacks: complex pricing and a steep learning curve for new users.\n\nAWS is widely used by startups, enterprises and government organisations for hosting applications, storing data and running workloads." }],
        mcq: [{ q: "Which AWS service provides virtual servers?", options: ["EC2", "S3", "RDS", "IAM"], answer: "EC2", explanation: "EC2 (Elastic Compute Cloud) provides virtual servers in AWS." }]
      },
      relatedSkills: ["cloud-fundamentals"],
      relatedTopics: ["cc-m2-t3", "cc-m5-t2"]
    }
  },
  "cc-m5-t2": {
    subject: "cc",
    moduleNumber: 5,
    moduleTitle: "Exploring Infrastructure as a Service (IaaS)",
    explanation: {
      definition: "Amazon Elastic Compute Cloud (EC2) provides resizable virtual servers in the cloud. Working with EC2 involves Amazon Machine Images, pricing models, system images and software, and creating accounts and instances.",
      whyNeeded: "EC2 lets customers rent virtual servers by the hour, scaling compute capacity up or down as needed without buying hardware.",
      howItWorks: "Choose an Amazon Machine Image (AMI), select an instance type and pricing model, launch the instance, and connect to it. The instance behaves like a remote server you control.",
      realWorldExample: "A developer launches an EC2 instance, installs a web server, and hosts a website accessible on the internet.",
      technicalExample: "Amazon Machine Images, pricing models, system images and software, creating an account and instance on EC2.",
      advantages: ["On-demand servers", "Choose instance types", "Pay per hour", "Full OS control"],
      limitations: ["You manage the OS", "Costs can rise if left running"],
      keyTerms: ["EC2", "Amazon Machine Image", "instance", "pricing models", "Elastic Compute Cloud"],
      examDefinition: "Working with Elastic Compute Cloud (EC2) involves Amazon Machine Images, pricing models, system images and software, creating an account and instance on EC2.",
      faqs: [
        { q: "What is an AMI?", a: "An Amazon Machine Image is a template that contains the software configuration (operating system and applications) for an EC2 instance." },
        { q: "Do you manage the EC2 operating system?", a: "Yes; with EC2 you control the guest OS, unlike PaaS where the provider manages it." }
      ],
      practice: {
        twoMark: [{ q: "What is Amazon EC2?", a: "A web service that provides resizable, secure compute capacity in the cloud - virtual servers you can launch on demand." }],
        fourMark: [{ q: "What is an Amazon Machine Image (AMI)?", a: "An AMI is a template containing the operating system and software configuration used to launch an EC2 instance." }],
        eightMark: [{ q: "Explain Amazon EC2: AMIs, pricing models, system images and launching an instance.", a: "Amazon Elastic Compute Cloud (EC2) provides resizable virtual servers (instances) in the cloud:\n\n1. Amazon Machine Images (AMIs): templates containing the operating system, applications and settings used to launch an instance.\n2. Pricing models: options such as On-Demand, Reserved and Spot instances, affecting cost.\n3. System images and software: the OS and applications bundled into an AMI.\n4. Creating an account and instance: sign up for AWS, choose an AMI and instance type, configure networking and launch.\n\nOnce launched, you connect to the instance (e.g. over SSH for Linux) and manage it like any server - installing software, configuring security and running applications.\n\nBenefits: on-demand capacity, choice of instance types, pay-per-hour pricing, full operating-system control. Drawbacks: you manage the OS and patching, and instances left running continue to incur cost." }],
        mcq: [{ q: "Which pricing model lets you bid for unused EC2 capacity?", options: ["On-Demand", "Reserved", "Spot", "Dedicated"], answer: "Spot", explanation: "Spot Instances let customers bid for unused EC2 capacity at lower prices." }]
      },
      relatedSkills: ["cloud-fundamentals", "aws"],
      relatedTopics: ["cc-m5-t1", "cc-m5-t3"]
    }
  },
  "cc-m5-t3": {
    subject: "cc",
    moduleNumber: 5,
    moduleTitle: "Exploring Infrastructure as a Service (IaaS)",
    explanation: {
      definition: "Amazon Storage Systems provide durable, scalable storage in AWS. Working with them involves Amazon Simple Storage Service (S3), Amazon Elastic Block Store (EBS) and CloudFront.",
      whyNeeded: "Applications need different storage types: object storage for files, block storage for virtual disks, and content delivery for fast global access.",
      howItWorks: "S3 stores objects in buckets, EBS provides block volumes attached to EC2 instances, and CloudFront delivers content from edge locations close to users.",
      realWorldExample: "A website stores images in S3, runs its database on an EBS volume, and uses CloudFront to deliver assets worldwide quickly.",
      technicalExample: "Amazon Simple Storage System (S3), Amazon Elastic Block Store (EBS) and CloudFront.",
      advantages: ["Durable object storage", "Fast block volumes", "Global content delivery"],
      limitations: ["Different services for different needs", "Data-transfer costs"],
      keyTerms: ["S3", "EBS", "CloudFront", "object storage", "block storage", "content delivery"],
      examDefinition: "Working with Amazon Storage Systems involves Amazon Simple Storage System (S3), Amazon Elastic Block Store (EBS) and CloudFront.",
      faqs: [
        { q: "What is Amazon S3?", a: "Simple Storage Service, an object storage service for storing and retrieving any amount of data." },
        { q: "What is CloudFront used for?", a: "Content delivery: distributing content to users with low latency through a global edge network." }
      ],
      practice: {
        twoMark: [{ q: "What is Amazon S3?", a: "Object storage for storing and retrieving files (objects) in buckets." }],
        fourMark: [{ q: "Distinguish S3 and EBS.", a: "S3 is object storage for files accessed over HTTP. EBS is block storage providing virtual disks attached to EC2 instances." }],
        eightMark: [{ q: "Explain Amazon Storage Systems: S3, EBS and CloudFront, with uses and differences.", a: "Amazon Storage Systems offer different kinds of storage:\n\n1. Amazon Simple Storage Service (S3): object storage. Data is stored as objects in buckets, accessed over HTTP. Good for backups, media files and static website hosting.\n2. Amazon Elastic Block Store (EBS): block storage. Provides virtual disks that attach to EC2 instances, behaving like local hard drives. Good for databases and boot volumes.\n3. CloudFront: a content delivery network (CDN). Copies content to edge locations worldwide so users download it from a nearby location, reducing latency.\n\nUse S3 for files and backups, EBS for database and instance storage, and CloudFront to speed up content delivery globally." }],
        mcq: [{ q: "Which AWS service is a content delivery network?", options: ["S3", "EBS", "CloudFront", "RDS"], answer: "CloudFront", explanation: "CloudFront is AWS's content delivery network." }]
      },
      relatedSkills: ["cloud-storage", "aws"],
      relatedTopics: ["cc-m5-t1", "cc-m5-t2"]
    }
  },
  "cc-m5-t4": {
    subject: "cc",
    moduleNumber: 5,
    moduleTitle: "Exploring Infrastructure as a Service (IaaS)",
    explanation: {
      definition: "Amazon Database Services provide managed databases in AWS. Working with them involves Amazon SimpleDB and Amazon Relational Database Service (RDS), and choosing a database for AWS.",
      whyNeeded: "Applications need databases but running them on EC2 means managing patches, backups and scaling; managed database services handle that automatically.",
      howItWorks: "SimpleDB is a simple NoSQL key-value store. RDS provides managed relational databases (MySQL, PostgreSQL, Oracle, SQL Server) with automated backups, patching and scaling. Customers choose based on data model and workload.",
      realWorldExample: "An application stores user profiles in SimpleDB and transaction records in an RDS MySQL database.",
      technicalExample: "Amazon SimpleDB, Amazon Relational Database Service (RDS) and choosing a database for AWS.",
      advantages: ["Managed backups", "Automated patching", "Choice of database engines"],
      limitations: ["Less control than self-managed", "Monthly cost"],
      keyTerms: ["SimpleDB", "RDS", "relational database", "NoSQL", "choosing a database"],
      examDefinition: "Understanding Amazon Database Services involves Amazon SimpleDB, Amazon Relational Database Service (RDS) and choosing a database for AWS.",
      faqs: [
        { q: "What is Amazon RDS?", a: "A managed relational database service that handles backups, patching and scaling for engines such as MySQL and PostgreSQL." },
        { q: "What is SimpleDB?", a: "A simple NoSQL key-value data store for less structured data." }
      ],
      practice: {
        twoMark: [{ q: "What is Amazon RDS?", a: "Amazon Relational Database Service, a managed relational database in AWS." }],
        fourMark: [{ q: "Distinguish SimpleDB and RDS.", a: "SimpleDB is a simple NoSQL key-value store. RDS is a managed relational database with SQL, automated backups and patching." }],
        eightMark: [{ q: "Explain Amazon Database Services: SimpleDB, RDS and how to choose a database for AWS.", a: "Amazon offers managed database services so customers do not have to run database software on EC2:\n\n1. Amazon SimpleDB: a NoSQL key-value data store for less structured data, easy to set up but limited in querying power.\n2. Amazon RDS (Relational Database Service): managed relational databases supporting engines such as MySQL, PostgreSQL, Oracle and SQL Server. RDS handles automated backups, software patching, failover and scaling.\n\nChoosing a database for AWS depends on the data model (relational vs key-value), query complexity, consistency needs and workload size. SimpleDB fits simple, flexible data; RDS fits structured, transactional workloads.\n\nBenefits: managed backups, automated patching, high availability, choice of engines. Drawback: less control than installing a database on EC2, plus ongoing service cost." }],
        mcq: [{ q: "Which AWS database service is managed and relational?", options: ["SimpleDB", "RDS", "S3", "EC2"], answer: "RDS", explanation: "RDS is Amazon's managed relational database service." }]
      },
      relatedSkills: ["cloud-storage", "aws"],
      relatedTopics: ["cc-m5-t1", "cc-m5-t3"]
    }
  }
};

/* Skills data */
var ccSkills = [
  { id: "cc-skill-cloud-fundamentals", title: "Cloud Computing Fundamentals", subject: "cc", level: "Beginner",
    description: "Understanding cloud concepts, characteristics, deployment and service models.",
    whyImportant: "Forms the foundation for every cloud role and certification.",
    relatedModules: [1, 2, 3], relatedTopics: ["cc-m1-t1", "cc-m2-t3"],
    prerequisites: ["Basic computer knowledge", "Internet basics"],
    learn: ["Cloud characteristics (NIST)", "Deployment models", "Service models (IaaS/PaaS/SaaS)", "Cloud benefits and risks"],
    exercises: ["Compare public vs private cloud", "Draw the cloud computing stack", "List pros and cons of each service model"],
    tools: ["AWS Free Tier", "Azure Portal", "Google Cloud Console"],
    miniProjects: ["Deploy a static website on a cloud free tier", "Create a cloud account and launch a VM"],
    progression: ["Cloud fundamentals -> Virtualization -> Service models -> Deployment -> Security"],
    assessment: "Explain cloud computing in your own words; list the three service models with examples."
  },
  { id: "cc-skill-linux", title: "Linux Fundamentals", subject: "cc", level: "Beginner",
    description: "Command-line navigation, file permissions, package management and shell scripting on Linux.",
    whyImportant: "Most cloud servers run Linux; you need the CLI to manage instances.",
    relatedModules: [1], relatedTopics: ["cc-m1-t2"],
    prerequisites: ["Cloud fundamentals"],
    learn: ["File system navigation", "Permissions (chmod/chown)", "Package managers (apt/yum)", "SSH access"],
    exercises: ["Create, copy, move and delete files via terminal", "Change file permissions", "Connect to an EC2 instance over SSH"],
    tools: ["Terminal", "PuTTY", "VS Code Remote SSH"],
    miniProjects: ["Set up a Linux VM and configure a web server", "Automate a backup with a shell script"],
    progression: ["Linux basics -> Shell scripting -> SSH -> Cloud instance management"],
    assessment: "Demonstrate SSH into a Linux instance and list running processes."
  },
  { id: "cc-skill-networking", title: "Computer Networking", subject: "cc", level: "Beginner",
    description: "IP addressing, subnets, DNS, TCP/IP, VPNs and network security basics.",
    whyImportant: "Cloud resources communicate over networks; you must configure VPCs, subnets and security groups.",
    relatedModules: [2], relatedTopics: ["cc-m2-t4"],
    prerequisites: ["Cloud fundamentals"],
    learn: ["IPv4/IPv6", "Subnets and CIDR", "DNS and DHCP", "TCP/UDP", "Firewalls and security groups"],
    exercises: ["Calculate subnet ranges", "Configure a security group", "Trace a network path with ping/traceroute"],
    tools: ["Cisco Packet Tracer", "AWS VPC", "Azure Virtual Network"],
    miniProjects: ["Create a VPC with public and private subnets", "Set up DNS records for a cloud domain"],
    progression: ["Network basics -> Subnets -> Cloud networking -> Load balancing"],
    assessment: "Explain the difference between a public and private subnet."
  },
  { id: "cc-skill-virtualization", title: "Virtualization", subject: "cc", level: "Beginner",
    description: "Hypervisors, virtual machines, templates and snapshots.",
    whyImportant: "Cloud infrastructure is built on virtualization; you need to provision and manage VMs.",
    relatedModules: [1], relatedTopics: ["cc-m1-t2"],
    prerequisites: ["Cloud fundamentals"],
    learn: ["Type 1 vs Type 2 hypervisors", "VM creation and sizing", "Snapshots and cloning", "Resource allocation"],
    exercises: ["Launch a VM on a hypervisor", "Take a snapshot and restore it", "Clone a VM template"],
    tools: ["VirtualBox", "VMware Workstation", "Hyper-V"],
    miniProjects: ["Build a three-tier lab using VMs", "Clone a base image and customize three instances"],
    progression: ["Virtualization basics -> VM management -> Cloud instances -> Containers"],
    assessment: "Create a VM, take a snapshot, make a change, then restore the snapshot."
  },
  { id: "cc-skill-cloud-storage", title: "Cloud Storage", subject: "cc", level: "Beginner",
    description: "Object storage, block storage, file storage and content delivery networks.",
    whyImportant: "Applications need durable storage; choosing the right storage service affects cost and performance.",
    relatedModules: [3, 5], relatedTopics: ["cc-m3-t1", "cc-m5-t3"],
    prerequisites: ["Cloud fundamentals"],
    learn: ["Object storage (S3)", "Block storage (EBS)", "File storage (EFS)", "CDN (CloudFront)", "Lifecycle policies"],
    exercises: ["Create an S3 bucket and upload objects", "Attach an EBS volume to an EC2 instance", "Set a lifecycle rule to move objects to Glacier"],
    tools: ["Amazon S3", "Amazon EBS", "Azure Blob Storage", "Google Cloud Storage"],
    miniProjects: ["Host a static website from an S3 bucket", "Set up object lifecycle management"],
    progression: ["Storage basics -> Object/block/file -> CDN -> Lifecycle and archival"],
    assessment: "Create an S3 bucket, upload a file, and make it publicly readable."
  },
  { id: "cc-skill-cloud-security", title: "Cloud Security", subject: "cc", level: "Intermediate",
    description: "Identity and access management, encryption, security groups and compliance.",
    whyImportant: "Cloud security is a shared responsibility; misconfigurations cause most cloud breaches.",
    relatedModules: [2, 3], relatedTopics: ["cc-m2-t5", "cc-m3-t2"],
    prerequisites: ["Cloud fundamentals", "Networking"],
    learn: ["IAM users, roles and policies", "Encryption at rest and in transit", "Security groups and NACLs", "MFA and least privilege"],
    exercises: ["Create an IAM user with restricted permissions", "Enable MFA on the root account", "Encrypt an EBS volume"],
    tools: ["AWS IAM", "Azure AD", "Google Cloud IAM", "AWS KMS"],
    miniProjects: ["Apply least-privilege policies to a project team", "Encrypt a storage bucket and verify access"],
    progression: ["Identity -> Encryption -> Network security -> Compliance and auditing"],
    assessment: "Create an IAM policy that allows read-only access to one S3 bucket."
  },
  { id: "cc-skill-aws", title: "AWS Fundamentals", subject: "cc", level: "Beginner",
    description: "Core AWS services: EC2, S3, IAM, VPC, RDS and CloudWatch.",
    whyImportant: "AWS is the most widely adopted cloud platform; fundamental skills are required for cloud roles.",
    relatedModules: [5], relatedTopics: ["cc-m5-t1", "cc-m5-t2", "cc-m5-t3", "cc-m5-t4"],
    prerequisites: ["Cloud fundamentals", "Networking"],
    learn: ["EC2 instances and pricing", "S3 buckets and objects", "IAM users and roles", "VPC and subnets", "RDS databases"],
    exercises: ["Launch an EC2 instance", "Create an S3 bucket", "Set up an RDS database", "View CloudWatch metrics"],
    tools: ["AWS Management Console", "AWS CLI", "AWS CloudFormation"],
    miniProjects: ["Deploy a web server on EC2 with an S3 backend", "Create a multi-tier architecture diagram"],
    progression: ["AWS core services -> Architecture -> Security -> DevOps integration"],
    assessment: "Launch an EC2 instance and connect to it over SSH."
  },
  { id: "cc-skill-azure", title: "Microsoft Azure Fundamentals", subject: "cc", level: "Beginner",
    description: "Core Azure services: virtual machines, storage, virtual networks and Active Directory.",
    whyImportant: "Azure is widely used in enterprises; knowing it broadens job opportunities.",
    relatedModules: [4], relatedTopics: ["cc-m4-t3"],
    prerequisites: ["Cloud fundamentals", "Networking"],
    learn: ["Azure virtual machines", "Azure Storage (Blob, File)", "Azure Virtual Network", "Azure Active Directory", "Azure Resource Manager"],
    exercises: ["Create an Azure VM", "Set up a storage account", "Configure a virtual network"],
    tools: ["Azure Portal", "Azure CLI", "ARM templates"],
    miniProjects: ["Deploy an application on Azure App Service", "Set up Azure AD for a small team"],
    progression: ["Azure core services -> Identity -> Networking -> DevOps"],
    assessment: "Create an Azure storage account and upload a blob."
  },
  { id: "cc-skill-gcp", title: "Google Cloud Fundamentals", subject: "cc", level: "Beginner",
    description: "Core Google Cloud services: Compute Engine, Cloud Storage, VPC and IAM.",
    whyImportant: "Google Cloud is strong in data and AI workloads; useful for data-science-oriented cloud roles.",
    relatedModules: [4], relatedTopics: ["cc-m4-t2"],
    prerequisites: ["Cloud fundamentals", "Networking"],
    learn: ["Compute Engine instances", "Cloud Storage buckets", "Google Cloud VPC", "Cloud IAM", "BigQuery basics"],
    exercises: ["Launch a Compute Engine VM", "Create a Cloud Storage bucket", "Set up IAM roles"],
    tools: ["Google Cloud Console", "gcloud CLI"],
    miniProjects: ["Deploy a container on Cloud Run", "Analyze a public dataset with BigQuery"],
    progression: ["GCP core services -> Data and AI -> Serverless -> Security"],
    assessment: "Create a Cloud Storage bucket and upload a file."
  },
  { id: "cc-skill-docker", title: "Docker Fundamentals", subject: "cc", level: "Intermediate",
    description: "Container images, containers, Dockerfiles and container registries.",
    whyImportant: "Containers package applications with dependencies, making cloud deployment consistent.",
    relatedModules: [4, 5], relatedTopics: ["cc-m4-t1"],
    prerequisites: ["Linux fundamentals", "Virtualization"],
    learn: ["Images vs containers", "Writing Dockerfiles", "Building and running containers", "Docker Hub"],
    exercises: ["Write a Dockerfile for a web app", "Build and run a container", "Push an image to Docker Hub"],
    tools: ["Docker Desktop", "Docker Hub", "Docker Compose"],
    miniProjects: ["Containerize a Python Flask app", "Run a multi-container app with Docker Compose"],
    progression: ["Docker basics -> Images -> Registries -> Compose -> Orchestration"],
    assessment: "Build a Docker image from a Dockerfile and run it as a container."
  },
  { id: "cc-skill-devops", title: "DevOps Basics", subject: "cc", level: "Intermediate",
    description: "CI/CD pipelines, infrastructure as code, monitoring and automation.",
    whyImportant: "Cloud teams deliver software continuously; DevOps practices automate build, test and deploy.",
    relatedModules: [4, 5], relatedTopics: ["cc-m4-t1"],
    prerequisites: ["Docker fundamentals", "Cloud fundamentals"],
    learn: ["CI/CD concepts", "Infrastructure as Code", "Automated testing", "Monitoring and logging"],
    exercises: ["Create a simple CI pipeline", "Write a Terraform or CloudFormation template", "Set up basic monitoring"],
    tools: ["GitHub Actions", "Jenkins", "Terraform", "AWS CloudFormation", "Prometheus"],
    miniProjects: ["Automate deployment of a containerized app", "Provision a VPC with infrastructure as code"],
    progression: ["CI/CD basics -> IaC -> Automated testing -> Monitoring -> GitOps"],
    assessment: "Explain the CI/CD pipeline stages and write a simple IaC snippet."
  },
  { id: "cc-skill-deployment", title: "Cloud Deployment", subject: "cc", level: "Intermediate",
    description: "Deploying applications to cloud platforms, configuring load balancers and autoscaling.",
    whyImportant: "Deployment is the final step that makes an application available to users.",
    relatedModules: [4, 5], relatedTopics: ["cc-m4-t1", "cc-m5-t2"],
    prerequisites: ["Docker fundamentals", "AWS fundamentals", "Networking"],
    learn: ["Deployment strategies", "Load balancers", "Autoscaling groups", "Blue-green vs rolling deployment"],
    exercises: ["Deploy an app behind a load balancer", "Configure an autoscaling group", "Perform a rolling update"],
    tools: ["AWS Elastic Beanstalk", "Azure App Service", "Google Cloud Run", "Kubernetes"],
    miniProjects: ["Deploy a containerized app with autoscaling", "Set up a load-balanced web tier"],
    progression: ["Single-instance deployment -> Load balancing -> Autoscaling -> Zero-downtime deployment"],
    assessment: "Deploy a simple application to a cloud platform and verify it responds to requests."
  }
];

var dsSkills = [
  { id: "ds-skill-python", title: "Python Programming", subject: "ds", level: "Beginner",
    description: "Python syntax, data types, functions, loops and modules.",
    whyImportant: "Python is the primary language for data science and machine learning.",
    relatedModules: [1, 2, 3, 4, 5], relatedTopics: ["ds-m1-t2", "ds-m2-t1"],
    prerequisites: ["Basic computer literacy"],
    learn: ["Variables and data types", "Lists, dictionaries, tuples", "Functions and modules", "File handling", "Exceptions"],
    exercises: ["Write a function to compute the mean of a list", "Read a file line by line", "Handle a divide-by-zero exception"],
    tools: ["Python 3", "VS Code", "Jupyter Notebook"],
    miniProjects: ["Build a command-line expense calculator", "Create a quiz game with file-based questions"],
    progression: ["Python basics -> Data structures -> Functions -> Modules -> OOP basics"],
    assessment: "Write a Python script that reads a CSV and prints column averages."
  },
  { id: "ds-skill-sql", title: "SQL", subject: "ds", level: "Beginner",
    description: "Structured Query Language for relational databases.",
    whyImportant: "Most business data lives in databases; SQL is the language to retrieve and combine it.",
    relatedModules: [2], relatedTopics: ["ds-m2-t2"],
    prerequisites: ["Python basics"],
    learn: ["SELECT, WHERE, ORDER BY", "JOINs (INNER, LEFT, RIGHT)", "GROUP BY and aggregation", "INSERT, UPDATE, DELETE", "CREATE TABLE"],
    exercises: ["Write a query to find top 5 students by marks", "Join students and marks tables", "Group data by department and compute averages"],
    tools: ["SQLite", "pgAdmin", "DBeaver", "Code Run SQL engine"],
    miniProjects: ["Build a small student database and run reports", "Write queries to answer business questions"],
    progression: ["Basic SELECT -> Joins -> Aggregation -> Subqueries -> Window functions"],
    assessment: "Write a SQL query that joins two tables and groups by a category."
  },
  { id: "ds-skill-numpy", title: "NumPy", subject: "ds", level: "Beginner",
    description: "Numerical computing with arrays and vectorized operations.",
    whyImportant: "NumPy arrays are the foundation of pandas, scikit-learn and most data-science tools.",
    relatedModules: [1], relatedTopics: ["ds-m1-t2"],
    prerequisites: ["Python basics"],
    learn: ["Array creation", "Array indexing and slicing", "Vectorized math", "Broadcasting", "Linear algebra basics"],
    exercises: ["Create a 2D array and compute row means", "Multiply two matrices", "Use boolean indexing to filter values"],
    tools: ["NumPy", "Jupyter Notebook"],
    miniProjects: ["Implement a simple image blur with array operations", "Build a grade calculator using vectorized math"],
    progression: ["NumPy arrays -> Indexing -> Vectorization -> Linear algebra -> Random numbers"],
    assessment: "Create a NumPy array and perform element-wise operations on it."
  },
  { id: "ds-skill-pandas", title: "Pandas", subject: "ds", level: "Beginner",
    description: "Data manipulation with DataFrames and Series.",
    whyImportant: "Pandas is the main tool for cleaning, transforming and exploring tabular data.",
    relatedModules: [1, 3, 4], relatedTopics: ["ds-m1-t2", "ds-m3-t1"],
    prerequisites: ["Python basics", "NumPy"],
    learn: ["DataFrame creation", "Indexing and selection", "Filtering and sorting", "GroupBy and aggregation", "Merging DataFrames"],
    exercises: ["Load a CSV and show the first 5 rows", "Filter rows where marks > 80", "Group by department and compute mean"],
    tools: ["pandas", "Jupyter Notebook"],
    miniProjects: ["Clean a messy dataset and produce summary statistics", "Merge sales and customer data into one report"],
    progression: ["DataFrame basics -> Selection -> Cleaning -> Aggregation -> Time series"],
    assessment: "Load a dataset, clean missing values, and produce a grouped summary."
  },
  { id: "ds-skill-statistics", title: "Statistics", subject: "ds", level: "Beginner",
    description: "Descriptive statistics, distributions, hypothesis testing basics.",
    whyImportant: "Statistics lets you distinguish signal from noise and support conclusions with evidence.",
    relatedModules: [3], relatedTopics: ["ds-m3-t3"],
    prerequisites: ["High-school mathematics"],
    learn: ["Mean, median, mode", "Variance and standard deviation", "Percentiles and quartiles", "Probability distributions", "Hypothesis testing basics"],
    exercises: ["Compute mean and standard deviation of a dataset", "Find Q1, median and Q3", "Interpret a p-value"],
    tools: ["Python statistics module", "NumPy", "SciPy"],
    miniProjects: ["Analyze a class marks dataset and summarize it", "Test whether two groups differ significantly"],
    progression: ["Descriptive stats -> Probability -> Distributions -> Inferential stats"],
    assessment: "Calculate mean, median, standard deviation and quartiles for a sample dataset."
  },
  { id: "ds-skill-probability", title: "Probability", subject: "ds", level: "Beginner",
    description: "Probability theory, conditional probability, Bayes' theorem, random variables.",
    whyImportant: "Machine-learning models are built on probability; you must understand uncertainty.",
    relatedModules: [3], relatedTopics: ["ds-m3-t3"],
    prerequisites: ["Statistics basics"],
    learn: ["Sample space and events", "Independent and dependent events", "Conditional probability", "Bayes' theorem", "Random variables and distributions"],
    exercises: ["Compute the probability of drawing a red card", "Apply Bayes' theorem to a medical test example", "List outcomes of rolling two dice"],
    tools: ["Python", "NumPy random", "SciPy stats"],
    miniProjects: ["Simulate dice rolls and compare to theoretical probability", "Build a simple spam-detection probability example"],
    progression: ["Basic probability -> Conditional probability -> Distributions -> Bayesian inference"],
    assessment: "Explain conditional probability with a real-world example."
  },
  { id: "ds-skill-data-cleaning", title: "Data Cleaning", subject: "ds", level: "Beginner",
    description: "Handling missing values, duplicates, outliers and inconsistent formats.",
    whyImportant: "Real-world data is dirty; cleaning is usually the largest part of any data-science project.",
    relatedModules: [3], relatedTopics: ["ds-m3-t1", "ds-m3-t2", "ds-m3-t3"],
    prerequisites: ["Pandas"],
    learn: ["Detect missing values", "Drop or fill missing data", "Remove duplicates", "Fix data types", "Detect and handle outliers"],
    exercises: ["Fill missing ages with the median", "Remove duplicate rows", "Cap outliers using the IQR rule"],
    tools: ["pandas", "NumPy"],
    miniProjects: ["Clean a customer dataset with missing values and duplicates", "Prepare raw sensor data for analysis"],
    progression: ["Missing values -> Duplicates -> Outliers -> Data types -> Validation"],
    assessment: "Demonstrate handling missing values and outliers in a pandas DataFrame."
  },
  { id: "ds-skill-data-viz", title: "Data Visualization", subject: "ds", level: "Beginner",
    description: "Creating charts and plots to explore and communicate data.",
    whyImportant: "Charts reveal patterns faster than tables; visualization is essential for exploration and reporting.",
    relatedModules: [5], relatedTopics: ["ds-m5-t1", "ds-m5-t2", "ds-m5-t3"],
    prerequisites: ["Pandas", "Python"],
    learn: ["Line charts", "Bar charts", "Scatter plots", "Histograms", "Box plots", "Heatmaps"],
    exercises: ["Plot monthly sales as a line chart", "Draw a histogram of student marks", "Create a box plot by department"],
    tools: ["matplotlib", "seaborn"],
    miniProjects: ["Build a dashboard of four charts for a dataset", "Create a correlation heatmap"],
    progression: ["Basic charts -> Statistical plots -> Multi-panel figures -> Interactive plots"],
    assessment: "Create three different chart types for one dataset and explain what each shows."
  },
  { id: "ds-skill-eda", title: "Exploratory Data Analysis (EDA)", subject: "ds", level: "Intermediate",
    description: "Summarizing and visualizing data to understand structure, relationships and anomalies.",
    whyImportant: "EDA guides every later step - cleaning, modelling and interpretation - by revealing what the data actually contains.",
    relatedModules: [1, 3, 5], relatedTopics: ["ds-m1-t1", "ds-m3-t1", "ds-m5-t1"],
    prerequisites: ["Pandas", "Data visualization"],
    learn: ["Univariate analysis", "Bivariate analysis", "Correlation analysis", "Missing-data patterns", "Outlier screening"],
    exercises: ["Produce summary statistics for all columns", "Plot pairwise relationships", "Identify highly correlated columns"],
    tools: ["pandas", "matplotlib", "seaborn"],
    miniProjects: ["Perform full EDA on the Iris dataset", "Profile a retail sales dataset"],
    progression: ["Univariate -> Bivariate -> Correlation -> Hypothesis generation"],
    assessment: "Present an EDA report with summary statistics and at least three charts."
  },
  { id: "ds-skill-machine-learning", title: "Machine Learning", subject: "ds", level: "Intermediate",
    description: "Supervised and unsupervised learning algorithms, training and prediction.",
    whyImportant: "ML enables predictions and decisions from data without explicit programming for every case.",
    relatedModules: [4], relatedTopics: ["ds-m4-t3"],
    prerequisites: ["Python", "Pandas", "Statistics"],
    learn: ["Regression", "Classification", "Clustering", "Train/test split", "Overfitting and underfitting"],
    exercises: ["Train a linear regression model", "Classify iris species with logistic regression", "Cluster data with k-means"],
    tools: ["scikit-learn"],
    miniProjects: ["Predict house prices with regression", "Classify customer churn with logistic regression"],
    progression: ["Regression -> Classification -> Clustering -> Model evaluation -> Feature engineering"],
    assessment: "Train and evaluate a classification model on a tabular dataset."
  },
  { id: "ds-skill-scikit-learn", title: "scikit-learn", subject: "ds", level: "Intermediate",
    description: "Python library for machine learning with a consistent fit/predict API.",
    whyImportant: "scikit-learn provides ready-to-use implementations of most classical ML algorithms.",
    relatedModules: [4], relatedTopics: ["ds-m4-t3"],
    prerequisites: ["NumPy", "Pandas", "Machine Learning basics"],
    learn: ["Estimator API (fit/predict)", "Preprocessing", "Pipeline", "Model selection", "Metrics"],
    exercises: ["Build a scikit-learn pipeline", "Use GridSearchCV for hyperparameters", "Compute accuracy and F1 score"],
    tools: ["scikit-learn"],
    miniProjects: ["Build a classification pipeline with preprocessing", "Compare three classifiers on one dataset"],
    progression: ["fit/predict API -> Pipelines -> Cross-validation -> Model tuning"],
    assessment: "Build a scikit-learn pipeline and report cross-validation accuracy."
  },
  { id: "ds-skill-feature-engineering", title: "Feature Engineering", subject: "ds", level: "Intermediate",
    description: "Creating, transforming and selecting features to improve model performance.",
    whyImportant: "Good features often matter more than the choice of algorithm.",
    relatedModules: [3, 4], relatedTopics: ["ds-m3-t2", "ds-m4-t1"],
    prerequisites: ["Pandas", "Machine Learning basics"],
    learn: ["Handling categorical features", "Scaling and normalization", "Polynomial features", "Feature selection", "Domain-specific features"],
    exercises: ["One-hot encode a city column", "Standardize numeric features", "Select top features with SelectKBest"],
    tools: ["pandas", "scikit-learn"],
    miniProjects: ["Engineer features from a raw date column", "Compare model performance before and after feature engineering"],
    progression: ["Categorical encoding -> Scaling -> Feature creation -> Feature selection"],
    assessment: "Transform a categorical column into numeric features and show improved model results."
  },
  { id: "ds-skill-model-evaluation", title: "Model Evaluation", subject: "ds", level: "Intermediate",
    description: "Measuring model performance with accuracy, precision, recall, F1, RMSE and confusion matrices.",
    whyImportant: "A model is only useful if you know how well it performs on unseen data.",
    relatedModules: [4], relatedTopics: ["ds-m4-t3"],
    prerequisites: ["Machine Learning", "scikit-learn"],
    learn: ["Confusion matrix", "Accuracy, precision, recall, F1", "ROC-AUC", "RMSE and MAE", "Cross-validation"],
    exercises: ["Print a confusion matrix", "Compute precision and recall", "Plot an ROC curve"],
    tools: ["scikit-learn", "matplotlib"],
    miniProjects: ["Evaluate three models on the same dataset", "Compare cross-validation scores"],
    progression: ["Classification metrics -> Regression metrics -> Cross-validation -> Model selection"],
    assessment: "Produce a full evaluation report (confusion matrix, precision, recall, F1) for a classifier."
  }
];

/* Learning paths */
var ccPath = {
  subject: "cc",
  title: "Cloud Computing Learning Path",
  stages: [
    { id: "cc-path-1", title: "Computer Fundamentals", order: 1, concepts: ["Hardware, software and operating systems", "Files, folders and networking basics"], prerequisites: ["None"], tasks: ["Identify parts of a computer", "Practise file management"], topics: [], skills: [], miniProjects: ["Set up a home network and share a folder"], checklist: ["Explain hardware vs software", "Describe an IP address"] },
    { id: "cc-path-2", title: "Networking Basics", order: 2, concepts: ["IP addressing, subnets, DNS, TCP/IP"], prerequisites: ["Computer fundamentals"], tasks: ["Calculate a subnet", "Use ping and traceroute"], topics: ["cc-m2-t4"], skills: ["cc-skill-networking"], miniProjects: ["Draw a small network with router and switches"], checklist: ["Explain IPv4 addressing", "Describe DNS resolution"] },
    { id: "cc-path-3", title: "Linux Basics", order: 3, concepts: ["Command line, permissions, SSH"], prerequisites: ["Networking basics"], tasks: ["Navigate the Linux file system", "Connect to a server over SSH"], topics: ["cc-m1-t2"], skills: ["cc-skill-linux"], miniProjects: ["Launch a Linux VM and configure users"], checklist: ["Change file permissions", "Edit a file with nano or vim"] },
    { id: "cc-path-4", title: "Cloud Computing Fundamentals", order: 4, concepts: ["On-demand self-service, elasticity, pay-as-you-go"], prerequisites: ["Linux basics"], tasks: ["Compare cloud providers", "Create a cloud account"], topics: ["cc-m1-t1"], skills: ["cc-skill-cloud-fundamentals"], miniProjects: ["Create a free-tier cloud account"], checklist: ["Define cloud computing", "List service models"] },
    { id: "cc-path-5", title: "Virtualization", order: 5, concepts: ["Hypervisors, virtual machines, snapshots"], prerequisites: ["Cloud fundamentals"], tasks: ["Create a VM", "Take and restore a snapshot"], topics: ["cc-m1-t2"], skills: ["cc-skill-virtualization"], miniProjects: ["Run three VMs on one host"], checklist: ["Explain a hypervisor", "Clone a VM"] },
    { id: "cc-path-6", title: "Cloud Service Models", order: 6, concepts: ["IaaS, PaaS, SaaS and shared responsibility"], prerequisites: ["Virtualization"], tasks: ["Classify services by model"], topics: ["cc-m2-t3"], skills: ["cc-skill-cloud-fundamentals"], miniProjects: ["Deploy the same app on IaaS and PaaS"], checklist: ["Distinguish IaaS, PaaS, SaaS"] },
    { id: "cc-path-7", title: "Cloud Deployment and Storage", order: 7, concepts: ["Object, block and file storage; deployment regions"], prerequisites: ["Service models"], tasks: ["Create a storage bucket", "Deploy a static site"], topics: ["cc-m5-t3", "cc-m5-t2"], skills: ["cc-skill-cloud-storage"], miniProjects: ["Host a website from cloud storage"], checklist: ["Create an S3 bucket", "Enable static website hosting"] },
    { id: "cc-path-8", title: "Cloud Platforms: AWS / Azure / GCP", order: 8, concepts: ["Core services of each platform"], prerequisites: ["Deployment and storage"], tasks: ["Launch a VM on one platform", "Compare pricing"], topics: ["cc-m5-t1", "cc-m4-t2", "cc-m4-t3"], skills: ["cc-skill-aws", "cc-skill-azure", "cc-skill-gcp"], miniProjects: ["Deploy an app on AWS and Azure"], checklist: ["Launch an EC2 instance", "Create an Azure VM"] },
    { id: "cc-path-9", title: "Cloud Security", order: 9, concepts: ["IAM, encryption, security groups, least privilege"], prerequisites: ["Cloud platforms"], tasks: ["Create an IAM user", "Enable MFA"], topics: ["cc-m3-t2"], skills: ["cc-skill-cloud-security"], miniProjects: ["Apply least-privilege policies"], checklist: ["Create an IAM role", "Encrypt a storage bucket"] },
    { id: "cc-path-10", title: "Docker and DevOps Fundamentals", order: 10, concepts: ["Container images, CI/CD, infrastructure as code"], prerequisites: ["Cloud security"], tasks: ["Build a Docker image", "Create a CI pipeline"], topics: ["cc-m4-t1"], skills: ["cc-skill-docker", "cc-skill-devops"], miniProjects: ["Containerize and deploy a web app"], checklist: ["Write a Dockerfile", "Run a CI pipeline"] },
    { id: "cc-path-11", title: "Practical Cloud Projects", order: 11, concepts: ["End-to-end cloud architecture"], prerequisites: ["DevOps fundamentals"], tasks: ["Build a multi-tier project", "Document the architecture"], topics: [], skills: [], miniProjects: ["Build a cloud-hosted application with database and storage"], checklist: ["Deploy a full-stack cloud app", "Write a project report"] }
  ]
};

var dsPath = {
  subject: "ds",
  title: "Data Science Learning Path",
  stages: [
    { id: "ds-path-1", title: "Python Fundamentals", order: 1, concepts: ["Syntax, data types, functions"], prerequisites: ["None"], tasks: ["Write a Python script", "Use lists and dictionaries"], topics: ["ds-m1-t2"], skills: ["ds-skill-python"], miniProjects: ["Command-line calculator"], checklist: ["Use variables and loops", "Define and call a function"] },
    { id: "ds-path-2", title: "SQL", order: 2, concepts: ["SELECT, JOINs, aggregation"], prerequisites: ["Python fundamentals"], tasks: ["Query a SQLite database", "Join two tables"], topics: ["ds-m2-t2"], skills: ["ds-skill-sql"], miniProjects: ["Student database report"], checklist: ["Write a JOIN query", "Use GROUP BY"] },
    { id: "ds-path-3", title: "NumPy", order: 3, concepts: ["Arrays, vectorized math"], prerequisites: ["SQL"], tasks: ["Create and reshape arrays", "Matrix multiplication"], topics: [], skills: ["ds-skill-numpy"], miniProjects: ["Grade calculator with NumPy"], checklist: ["Index a 2D array", "Broadcast an operation"] },
    { id: "ds-path-4", title: "Pandas", order: 4, concepts: ["DataFrames, selection, cleaning"], prerequisites: ["NumPy"], tasks: ["Load a CSV", "Filter and group data"], topics: ["ds-m1-t2", "ds-m3-t1"], skills: ["ds-skill-pandas"], miniProjects: ["Clean a dataset and summarise"], checklist: ["Handle missing values", "Group by category"] },
    { id: "ds-path-5", title: "Statistics and Probability", order: 5, concepts: ["Distributions, hypothesis testing"], prerequisites: ["Pandas"], tasks: ["Compute mean and standard deviation", "Apply Bayes' theorem"], topics: ["ds-m3-t3"], skills: ["ds-skill-statistics", "ds-skill-probability"], miniProjects: ["Summarize a class marks dataset"], checklist: ["Calculate quartiles", "Interpret a p-value"] },
    { id: "ds-path-6", title: "Data Cleaning", order: 6, concepts: ["Missing values, duplicates, outliers"], prerequisites: ["Statistics"], tasks: ["Fill missing values", "Remove duplicates"], topics: ["ds-m3-t1", "ds-m3-t2", "ds-m3-t3"], skills: ["ds-skill-data-cleaning"], miniProjects: ["Clean a real-world dataset"], checklist: ["Cap outliers with IQR", "Standardize text fields"] },
    { id: "ds-path-7", title: "Data Visualization", order: 7, concepts: ["Charts for exploration"], prerequisites: ["Data cleaning"], tasks: ["Draw line and bar charts", "Create a scatter plot"], topics: ["ds-m5-t1", "ds-m5-t2"], skills: ["ds-skill-data-viz"], miniProjects: ["Four-chart dataset dashboard"], checklist: ["Choose the right chart type", "Add titles and labels"] },
    { id: "ds-path-8", title: "Exploratory Data Analysis", order: 8, concepts: ["Univariate, bivariate, correlation"], prerequisites: ["Visualization"], tasks: ["Profile a dataset", "Find correlated columns"], topics: ["ds-m1-t1"], skills: ["ds-skill-eda"], miniProjects: ["EDA on Iris dataset"], checklist: ["Produce summary statistics", "Draw a correlation heatmap"] },
    { id: "ds-path-9", title: "Machine Learning", order: 9, concepts: ["Regression, classification, clustering"], prerequisites: ["EDA"], tasks: ["Train a model", "Split train/test data"], topics: ["ds-m4-t3"], skills: ["ds-skill-machine-learning"], miniProjects: ["Predict house prices"], checklist: ["Explain overfitting", "Train a classifier"] },
    { id: "ds-path-10", title: "Model Evaluation", order: 10, concepts: ["Accuracy, precision, recall, F1, ROC"], prerequisites: ["Machine Learning"], tasks: ["Print a confusion matrix", "Compare models"], topics: [], skills: ["ds-skill-model-evaluation"], miniProjects: ["Compare three classifiers"], checklist: ["Compute F1 score", "Plot an ROC curve"] },
    { id: "ds-path-11", title: "Practical Data Science Projects", order: 11, concepts: ["End-to-end data projects"], prerequisites: ["Model evaluation"], tasks: ["Complete an end-to-end project", "Present findings"], topics: [], skills: ["ds-skill-feature-engineering"], miniProjects: ["Expense tracker analysis", "Iris classification"], checklist: ["Clean and explore data", "Train and evaluate a model", "Present results"] }
  ]
};

/* Careers */
var ccCareers = [
  { id: "cc-career-cloud-support", title: "Cloud Support Associate", subject: "cc",
    overview: "First point of contact for cloud customers; troubleshoots billing, access and basic service issues.",
    responsibilities: ["Respond to support tickets", "Diagnose access and billing problems", "Escalate complex issues to engineers"],
    skills: ["cc-skill-cloud-fundamentals", "cc-skill-linux", "cc-skill-networking"],
    path: ["cc-path-1", "cc-path-2", "cc-path-3", "cc-path-4"],
    certifications: ["AWS Cloud Practitioner", "Azure Fundamentals (AZ-900)"],
    projects: ["Deploy a static website on a cloud free tier", "Create a cloud account and launch a VM"],
    interviews: ["Cloud fundamentals", "Troubleshooting scenarios", "Basic Linux commands"],
    resume: ["Cloud fundamentals", "Linux basics", "Ticketing systems"],
    checklist: ["Complete cloud fundamentals path", "Earn a foundational cloud certification"]
  },
  { id: "cc-career-cloud-engineer", title: "Cloud Engineer", subject: "cc",
    overview: "Designs, builds and maintains cloud infrastructure and services.",
    responsibilities: ["Provision cloud resources", "Automate infrastructure", "Monitor performance and cost"],
    skills: ["cc-skill-cloud-fundamentals", "cc-skill-aws", "cc-skill-networking", "cc-skill-devops"],
    path: ["cc-path-4", "cc-path-5", "cc-path-6", "cc-path-7", "cc-path-8", "cc-path-10"],
    certifications: ["AWS Solutions Architect Associate", "Azure Administrator (AZ-104)"],
    projects: ["Deploy a multi-tier application", "Automate deployment with CI/CD"],
    interviews: ["VPC design", "EC2 and S3", "Infrastructure as Code"],
    resume: ["AWS", "Terraform or CloudFormation", "CI/CD pipelines"],
    checklist: ["Deploy a production-like architecture", "Automate one deployment pipeline"]
  },
  { id: "cc-career-cloud-admin", title: "Cloud Administrator", subject: "cc",
    overview: "Manages day-to-day cloud operations, access control and cost optimization.",
    responsibilities: ["Manage user identities", "Monitor spend and usage", "Apply security patches"],
    skills: ["cc-skill-cloud-security", "cc-skill-aws", "cc-skill-azure"],
    path: ["cc-path-4", "cc-path-7", "cc-path-8", "cc-path-9"],
    certifications: ["Azure Administrator (AZ-104)", "AWS SysOps Administrator"],
    projects: ["Set up IAM roles and policies", "Configure cost alerts and budgets"],
    interviews: ["IAM policies", "Cost optimization", "Backup and disaster recovery"],
    resume: ["Identity management", "Cost monitoring", "Backup strategies"],
    checklist: ["Apply least-privilege access", "Set up billing alerts"]
  },
  { id: "cc-career-cloud-dev", title: "Cloud Developer", subject: "cc",
    overview: "Builds applications that run on cloud platforms using cloud-native services.",
    responsibilities: ["Write cloud-native code", "Integrate APIs and storage", "Deploy via containers"],
    skills: ["cc-skill-aws", "cc-skill-docker", "cc-skill-devops"],
    path: ["cc-path-7", "cc-path-8", "cc-path-10"],
    certifications: ["AWS Developer Associate", "Azure Developer (AZ-204)"],
    projects: ["Containerize a Python web app", "Deploy on AWS Elastic Beanstalk"],
    interviews: ["Serverless computing", "Container orchestration", "REST APIs"],
    resume: ["Docker", "Serverless functions", "Cloud SDKs"],
    checklist: ["Deploy a containerized app", "Use a cloud SDK in code"]
  },
  { id: "cc-career-devops", title: "DevOps Engineer", subject: "cc",
    overview: "Bridges development and operations with automation, CI/CD and monitoring.",
    responsibilities: ["Build CI/CD pipelines", "Manage infrastructure as code", "Monitor application health"],
    skills: ["cc-skill-devops", "cc-skill-docker", "cc-skill-cloud-security"],
    path: ["cc-path-8", "cc-path-9", "cc-path-10"],
    certifications: ["AWS DevOps Engineer Professional", "Certified Kubernetes Administrator"],
    projects: ["Automate deployment of a containerized app", "Provision infrastructure with Terraform"],
    interviews: ["Pipeline design", "Container orchestration", "Monitoring tools"],
    resume: ["GitHub Actions", "Terraform", "Kubernetes"],
    checklist: ["Run a CI/CD pipeline", "Provision infrastructure as code"]
  },
  { id: "cc-career-cloud-security", title: "Cloud Security Engineer", subject: "cc",
    overview: "Protects cloud environments from threats and ensures compliance.",
    responsibilities: ["Configure identity and access policies", "Encrypt data at rest and in transit", "Respond to security incidents"],
    skills: ["cc-skill-cloud-security", "cc-skill-networking", "cc-skill-aws"],
    path: ["cc-path-8", "cc-path-9"],
    certifications: ["AWS Security Specialty", "CCSK (Certificate of Cloud Security Knowledge)"],
    projects: ["Apply least-privilege IAM policies", "Encrypt all storage buckets"],
    interviews: ["Shared responsibility model", "Incident response", "Encryption standards"],
    resume: ["IAM", "Encryption", "Security monitoring"],
    checklist: ["Audit one cloud account for misconfigurations", "Implement MFA everywhere"]
  },
  { id: "cc-career-sre", title: "Site Reliability Engineer", subject: "cc",
    overview: "Ensures cloud services are reliable, scalable and available using software engineering practices.",
    responsibilities: ["Define service-level objectives", "Automate incident response", "Improve system observability"],
    skills: ["cc-skill-devops", "cc-skill-aws", "cc-skill-networking"],
    path: ["cc-path-8", "cc-path-10", "cc-path-11"],
    certifications: ["AWS DevOps Engineer Professional", "Google Cloud Professional Cloud DevOps Engineer"],
    projects: ["Set up autoscaling and load balancing", "Build a monitoring dashboard"],
    interviews: ["SLOs and SLIs", "Chaos engineering", "Capacity planning"],
    resume: ["Observability", "Autoscaling", "Incident management"],
    checklist: ["Define an SLO for a service", "Build a health dashboard"]
  }
];

var dsCareers = [
  { id: "ds-career-data-analyst", title: "Data Analyst", subject: "ds",
    overview: "Collects, cleans and analyses data to produce reports and dashboards for business decisions.",
    responsibilities: ["Build dashboards", "Write SQL queries", "Present findings to stakeholders"],
    skills: ["ds-skill-sql", "ds-skill-pandas", "ds-skill-data-viz", "ds-skill-eda"],
    path: ["ds-path-1", "ds-path-2", "ds-path-4", "ds-path-7", "ds-path-8"],
    certifications: ["Google Data Analytics", "Microsoft PL-300"],
    projects: ["Expense Tracker Analysis", "Student Performance Analysis"],
    interviews: ["SQL", "Pandas", "Chart selection", "Business case studies"],
    resume: ["SQL", "pandas", "Tableau or Power BI", "Excel"],
    checklist: ["Build one dashboard", "Write complex SQL queries"]
  },
  { id: "ds-career-junior-ds", title: "Junior Data Scientist", subject: "ds",
    overview: "Assists senior scientists with data preparation, modelling and experiment tracking.",
    responsibilities: ["Clean and prepare data", "Train baseline models", "Document experiments"],
    skills: ["ds-skill-python", "ds-skill-pandas", "ds-skill-statistics", "ds-skill-machine-learning"],
    path: ["ds-path-1", "ds-path-4", "ds-path-5", "ds-path-6", "ds-path-9"],
    certifications: ["IBM Data Science", "Microsoft Azure Data Scientist"],
    projects: ["Iris Flower Classification", "Expense Tracker Analysis"],
    interviews: ["Python", "Statistics", "Supervised learning", "Model evaluation"],
    resume: ["Python", "pandas", "scikit-learn", "Jupyter"],
    checklist: ["Train and evaluate one classifier", "Document an experiment end to end"]
  },
  { id: "ds-career-ml-engineer", title: "Machine Learning Engineer", subject: "ds",
    overview: "Deploys and scales machine-learning models in production.",
    responsibilities: ["Package models as APIs", "Monitor model performance", "Automate retraining"],
    skills: ["ds-skill-scikit-learn", "ds-skill-model-evaluation", "ds-skill-feature-engineering"],
    path: ["ds-path-9", "ds-path-10", "ds-path-11"],
    certifications: ["AWS Machine Learning Specialty", "TensorFlow Developer"],
    projects: ["Machine Learning Prediction Project"],
    interviews: ["Model deployment", "ML pipelines", "Feature stores"],
    resume: ["scikit-learn", "MLOps", "Docker", "FastAPI or Flask"],
    checklist: ["Deploy a model as an API", "Monitor prediction drift"]
  },
  { id: "ds-career-bi-analyst", title: "Business Intelligence Analyst", subject: "ds",
    overview: "Turns business data into dashboards and reports that guide strategy.",
    responsibilities: ["Design data models", "Build KPI dashboards", "Support executive decisions"],
    skills: ["ds-skill-sql", "ds-skill-data-viz", "ds-skill-eda"],
    path: ["ds-path-2", "ds-path-4", "ds-path-7", "ds-path-8"],
    certifications: ["Microsoft PL-300", "Tableau Desktop Specialist"],
    projects: ["Data Visualization Dashboard"],
    interviews: ["DAX or Power Query", "Data modelling", "KPI design"],
    resume: ["Power BI", "Tableau", "SQL", "Data modelling"],
    checklist: ["Publish a KPI dashboard", "Model a star-schema dataset"]
  },
  { id: "ds-career-data-engineer", title: "Data Engineer", subject: "ds",
    overview: "Builds and maintains pipelines that move and store data for analysts and scientists.",
    responsibilities: ["Design ETL pipelines", "Manage data warehouses", "Ensure data quality"],
    skills: ["ds-skill-sql", "ds-skill-python", "ds-skill-pandas"],
    path: ["ds-path-2", "ds-path-4", "ds-path-11"],
    certifications: ["Google Cloud Data Engineer", "AWS Data Analytics Specialty"],
    projects: ["Student Performance Analysis"],
    interviews: ["ETL design", "Data modelling", "Spark or SQL tuning"],
    resume: ["SQL", "Python", "Airflow", "Data warehousing"],
    checklist: ["Build one ETL pipeline", "Design a data model"]
  },
  { id: "ds-career-python-dev", title: "Python Developer", subject: "ds",
    overview: "Writes Python applications and libraries, often supporting data pipelines and APIs.",
    responsibilities: ["Write clean Python code", "Build APIs", "Test and debug applications"],
    skills: ["ds-skill-python", "ds-skill-pandas"],
    path: ["ds-path-1", "ds-path-2"],
    certifications: ["PCAP", "PCPP"],
    projects: ["Expense Tracker Analysis"],
    interviews: ["Python OOP", "Decorators and generators", "Unit testing"],
    resume: ["Python", "Django or Flask", "REST APIs", "pytest"],
    checklist: ["Publish a Python package", "Write unit tests for a module"]
  },
  { id: "ds-career-ai-ml", title: "AI/ML Associate", subject: "ds",
    overview: "Supports AI and machine-learning projects by preparing data, running experiments and documenting results.",
    responsibilities: ["Label and prepare data", "Run training experiments", "Track model metrics"],
    skills: ["ds-skill-machine-learning", "ds-skill-scikit-learn", "ds-skill-data-cleaning"],
    path: ["ds-path-6", "ds-path-9", "ds-path-10"],
    certifications: ["Microsoft Azure AI Fundamentals", "Google Cloud ML Engineer"],
    projects: ["Iris Flower Classification", "Machine Learning Prediction Project"],
    interviews: ["Supervised vs unsupervised", "Training vs inference", "Bias in data"],
    resume: ["scikit-learn", "pandas", "Jupyter", "Model evaluation"],
    checklist: ["Complete an ML experiment end to end", "Report model metrics clearly"]
  }
];

/* Projects */
var ccProjects = [
  { id: "cc-proj-1", title: "Cloud-Hosted Website", subject: "cc", category: "Cloud Hosting", difficulty: "Beginner",
    objective: "Host a static website on cloud storage with a custom domain and HTTPS.",
    requiredSkills: ["cc-skill-cloud-fundamentals", "cc-skill-cloud-storage"],
    prerequisites: ["Cloud account", "Basic HTML"],
    technologies: ["Amazon S3", "CloudFront", "Route 53"],
    steps: ["Create an S3 bucket", "Upload website files", "Enable static website hosting", "Configure CloudFront and custom domain"],
    expectedOutput: "Website accessible over HTTPS via a custom domain.",
    outcomes: ["Understand object storage", "Configure a CDN", "Manage DNS records"],
    relatedModules: [2, 3, 5], relatedTopics: ["cc-m5-t3"],
    careerRelevance: ["Cloud Support Associate", "Cloud Engineer"]
  },
  { id: "cc-proj-2", title: "Cloud Storage Application", subject: "cc", category: "Storage", difficulty: "Beginner",
    objective: "Build an application that uploads, downloads and organizes files in cloud object storage.",
    requiredSkills: ["cc-skill-cloud-storage", "cc-skill-python"],
    prerequisites: ["Python", "Cloud SDK"],
    technologies: ["Amazon S3", "Python boto3", "IAM"],
    steps: ["Create an S3 bucket", "Write Python upload/download functions", "Apply bucket policies", "Test file versioning"],
    expectedOutput: "A working file upload/download application.",
    outcomes: ["Use cloud storage APIs", "Manage access policies", "Handle object lifecycle"],
    relatedModules: [3, 5], relatedTopics: ["cc-m5-t3"],
    careerRelevance: ["Cloud Engineer", "Cloud Developer"]
  },
  { id: "cc-proj-3", title: "Virtual Machine Setup", subject: "cc", category: "Compute", difficulty: "Intermediate",
    objective: "Provision and configure a cloud virtual machine with a web server.",
    requiredSkills: ["cc-skill-linux", "cc-skill-aws", "cc-skill-virtualization"],
    prerequisites: ["Linux basics", "Cloud account"],
    technologies: ["Amazon EC2", "Linux", "SSH", "Security groups"],
    steps: ["Launch an EC2 instance", "Connect over SSH", "Install a web server", "Configure security group rules"],
    expectedOutput: "A running web server accessible over the internet.",
    outcomes: ["Manage cloud instances", "Configure networking", "Harden a server"],
    relatedModules: [1, 5], relatedTopics: ["cc-m1-t2", "cc-m5-t2"],
    careerRelevance: ["Cloud Administrator", "Cloud Engineer"]
  },
  { id: "cc-proj-4", title: "Cloud Database Application", subject: "cc", category: "Database", difficulty: "Intermediate",
    objective: "Connect an application to a managed cloud database.",
    requiredSkills: ["cc-skill-cloud-storage", "cc-skill-sql"],
    prerequisites: ["SQL basics", "Cloud account"],
    technologies: ["Amazon RDS", "SQL", "Python"],
    steps: ["Create an RDS instance", "Design the schema", "Connect the application", "Set up backups"],
    expectedOutput: "Application reading from and writing to a cloud database.",
    outcomes: ["Provision managed databases", "Design schemas", "Manage backups"],
    relatedModules: [5], relatedTopics: ["cc-m5-t4"],
    careerRelevance: ["Cloud Engineer", "Data Engineer"]
  },
  { id: "cc-proj-5", title: "Containerized Application", subject: "cc", category: "Containers", difficulty: "Intermediate",
    objective: "Containerize an application and deploy it to a cloud container service.",
    requiredSkills: ["cc-skill-docker", "cc-skill-devops"],
    prerequisites: ["Docker basics", "Cloud account"],
    technologies: ["Docker", "Amazon ECS", "GitHub Actions"],
    steps: ["Write a Dockerfile", "Build and push the image", "Create an ECS cluster", "Deploy the service"],
    expectedOutput: "Containerized application running on a cloud orchestrator.",
    outcomes: ["Build container images", "Use container registries", "Deploy orchestrated services"],
    relatedModules: [4, 5], relatedTopics: ["cc-m4-t1"],
    careerRelevance: ["DevOps Engineer", "Cloud Developer"]
  },
  { id: "cc-proj-6", title: "Basic Cloud Deployment Project", subject: "cc", category: "Deployment", difficulty: "Intermediate",
    objective: "Deploy a multi-tier application with load balancing and autoscaling.",
    requiredSkills: ["cc-skill-deployment", "cc-skill-cloud-security"],
    prerequisites: ["Containerized application", "Cloud security basics"],
    technologies: ["AWS Elastic Beanstalk", "Auto Scaling", "Elastic Load Balancer"],
    steps: ["Package the application", "Configure a load balancer", "Set up autoscaling", "Monitor health"],
    expectedOutput: "Scalable, load-balanced cloud application.",
    outcomes: ["Design for scale", "Monitor application health", "Handle traffic spikes"],
    relatedModules: [4, 5], relatedTopics: ["cc-m4-t1", "cc-m5-t2"],
    careerRelevance: ["Site Reliability Engineer", "DevOps Engineer"]
  }
];

var dsProjects = [
  { id: "ds-proj-1", title: "Expense Tracker Analysis", subject: "ds", category: "Data Analysis", difficulty: "Beginner",
    objective: "Analyze personal expense data to find spending patterns and savings opportunities.",
    requiredSkills: ["ds-skill-pandas", "ds-skill-data-viz", "ds-skill-eda"],
    prerequisites: ["Python", "Pandas"],
    technologies: ["pandas", "matplotlib", "seaborn", "Jupyter"],
    steps: ["Load expense data", "Clean missing values", "Group by category", "Plot monthly trends", "Identify top spending areas"],
    expectedOutput: "A Jupyter notebook with cleaned data, summary statistics and charts.",
    outcomes: ["Data cleaning", "Exploratory analysis", "Visual storytelling"],
    relatedModules: [1, 3, 5], relatedTopics: ["ds-m1-t2", "ds-m3-t1", "ds-m5-t1"],
    careerRelevance: ["Data Analyst", "Junior Data Scientist"]
  },
  { id: "ds-proj-2", title: "Iris Flower Classification", subject: "ds", category: "Machine Learning", difficulty: "Beginner",
    objective: "Classify Iris species from sepal and petal measurements using machine learning.",
    requiredSkills: ["ds-skill-machine-learning", "ds-skill-scikit-learn", "ds-skill-model-evaluation"],
    prerequisites: ["Pandas", "scikit-learn"],
    technologies: ["scikit-learn", "pandas", "matplotlib"],
    steps: ["Load the Iris dataset", "Split into train/test sets", "Train a classifier", "Evaluate with accuracy and confusion matrix", "Visualize decision boundaries"],
    expectedOutput: "A trained classification model with an evaluation report.",
    outcomes: ["Supervised learning", "Model evaluation", "Classification metrics"],
    relatedModules: [4, 5], relatedTopics: ["ds-m4-t3", "ds-m5-t2"],
    careerRelevance: ["Junior Data Scientist", "Machine Learning Engineer"]
  },
  { id: "ds-proj-3", title: "Exploratory Data Analysis", subject: "ds", category: "EDA", difficulty: "Beginner",
    objective: "Profile an unfamiliar dataset and produce a summary report with charts.",
    requiredSkills: ["ds-skill-eda", "ds-skill-pandas", "ds-skill-data-viz"],
    prerequisites: ["Pandas", "matplotlib"],
    technologies: ["pandas", "matplotlib", "seaborn"],
    steps: ["Load the dataset", "Inspect shape and data types", "Check for missing values", "Plot distributions", "Compute correlations"],
    expectedOutput: "An EDA report with profile statistics and visualizations.",
    outcomes: ["Dataset profiling", "Anomaly detection", "Correlation analysis"],
    relatedModules: [1, 5], relatedTopics: ["ds-m1-t1", "ds-m5-t1"],
    careerRelevance: ["Data Analyst", "Business Intelligence Analyst"]
  },
  { id: "ds-proj-4", title: "Data Visualization Dashboard", subject: "ds", category: "Visualization", difficulty: "Intermediate",
    objective: "Build an interactive dashboard showing key metrics from a dataset.",
    requiredSkills: ["ds-skill-data-viz", "ds-skill-eda"],
    prerequisites: ["EDA", "matplotlib"],
    technologies: ["matplotlib", "seaborn", "streamlit or plotly"],
    steps: ["Select key metrics", "Create individual charts", "Arrange in a dashboard layout", "Add filters", "Export screenshots"],
    expectedOutput: "A dashboard displaying key performance indicators with filters.",
    outcomes: ["Dashboard design", "Metric selection", "Visual communication"],
    relatedModules: [5], relatedTopics: ["ds-m5-t2", "ds-m5-t3"],
    careerRelevance: ["Business Intelligence Analyst", "Data Analyst"]
  },
  { id: "ds-proj-5", title: "Student Performance Analysis", subject: "ds", category: "Analysis", difficulty: "Intermediate",
    objective: "Analyze student marks to find factors affecting performance.",
    requiredSkills: ["ds-skill-pandas", "ds-skill-statistics", "ds-skill-eda"],
    prerequisites: ["Statistics", "Pandas"],
    technologies: ["pandas", "scipy", "matplotlib"],
    steps: ["Load student data", "Clean and merge datasets", "Analyze marks by department", "Test for significant differences", "Report findings"],
    expectedOutput: "An analysis report with statistics and recommendations.",
    outcomes: ["Hypothesis testing", "Group comparison", "Data-driven recommendations"],
    relatedModules: [3, 5], relatedTopics: ["ds-m3-t3", "ds-m5-t3"],
    careerRelevance: ["Data Analyst", "Data Scientist"]
  },
  { id: "ds-proj-6", title: "Machine Learning Prediction Project", subject: "ds", category: "Prediction", difficulty: "Intermediate",
    objective: "Build a predictive model for a real-world target variable.",
    requiredSkills: ["ds-skill-machine-learning", "ds-skill-feature-engineering", "ds-skill-model-evaluation"],
    prerequisites: ["Machine learning basics", "Feature engineering"],
    technologies: ["scikit-learn", "pandas", "matplotlib"],
    steps: ["Select a dataset", "Engineer features", "Train and tune a model", "Evaluate on held-out data", "Document the pipeline"],
    expectedOutput: "A predictive model with a full training and evaluation pipeline.",
    outcomes: ["End-to-end ML", "Feature engineering", "Model tuning"],
    relatedModules: [4], relatedTopics: ["ds-m4-t3"],
    careerRelevance: ["Machine Learning Engineer", "AI/ML Associate"]
  }
];

/* Interviews */
var ccInterviews = {
  subject: "cc",
  sections: [
    { id: "cc-int-fundamentals", title: "Cloud Fundamentals", questions: [
      { q: "What is cloud computing?", a: "On-demand delivery of computing resources over the internet with pay-as-you-go pricing.", topic: "cc-m1-t1" },
      { q: "Name the five essential characteristics of cloud computing.", a: "On-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.", topic: "cc-m1-t1" },
      { q: "What is the difference between CapEx and OpEx in cloud?", a: "CapEx is upfront hardware spending; OpEx is pay-as-you-go operational spending in the cloud.", topic: "cc-m1-t1" }
    ]},
    { id: "cc-int-servicemodels", title: "Service Models", questions: [
      { q: "Distinguish IaaS, PaaS and SaaS.", a: "IaaS provides virtual machines/storage; PaaS provides a development platform; SaaS provides ready-to-use software.", topic: "cc-m2-t3" },
      { q: "Give one example of each service model.", a: "IaaS: AWS EC2; PaaS: Google App Engine; SaaS: Salesforce.", topic: "cc-m2-t3" }
    ]},
    { id: "cc-int-deployment", title: "Deployment Models", questions: [
      { q: "Compare public, private, hybrid and community clouds.", a: "Public: shared over internet. Private: dedicated to one organization. Hybrid: mix of public and private. Community: shared by organizations with common concerns.", topic: "cc-m2-t2" }
    ]},
    { id: "cc-int-virtualization", title: "Virtualization", questions: [
      { q: "What is a hypervisor and name two types.", a: "A hypervisor creates and manages VMs. Type 1 runs on hardware (Xen, VMware ESXi); Type 2 runs on an OS (VirtualBox).", topic: "cc-m1-t2" },
      { q: "Name three virtualization technologies from the syllabus.", a: "Xen, VMware and Hyper-V.", topic: "cc-m1-t2" }
    ]},
    { id: "cc-int-networking", title: "Networking", questions: [
      { q: "What is the difference between a public and private subnet?", a: "A public subnet has a route to an internet gateway; a private subnet does not.", topic: "cc-m2-t4" }
    ]},
    { id: "cc-int-storage", title: "Storage", questions: [
      { q: "Compare object, block and file storage.", a: "Object storage (S3) stores unstructured data as objects. Block storage (EBS) provides raw volumes. File storage (EFS) provides shared file systems.", topic: "cc-m5-t3" }
    ]},
    { id: "cc-int-security", title: "Security", questions: [
      { q: "What is the shared responsibility model?", a: "The cloud provider secures the cloud infrastructure; the customer secures data, identities and configurations.", topic: "cc-m3-t2" }
    ]},
    { id: "cc-int-awsazure", title: "AWS / Azure Fundamentals", questions: [
      { q: "Name three core AWS services.", a: "EC2 (compute), S3 (storage), IAM (identity).", topic: "cc-m5-t1" },
      { q: "Name three core Azure services.", a: "Azure Virtual Machines, Azure Storage, Azure Active Directory.", topic: "cc-m4-t3" }
    ]},
    { id: "cc-int-scenario", title: "Scenario-Based", questions: [
      { q: "A company wants to host a website with no server management. Which service model fits?", a: "PaaS or SaaS, depending on whether they build the app or use a ready-made one.", topic: "cc-m2-t3" },
      { q: "A startup needs a database but no DBA. Which AWS service fits?", a: "Amazon RDS (managed relational database).", topic: "cc-m5-t4" }
    ]}
  ]
};

var dsInterviews = {
  subject: "ds",
  sections: [
    { id: "ds-int-python", title: "Python", questions: [
      { q: "What is a list comprehension?", a: "A concise way to create lists: [x*2 for x in range(5)].", topic: "ds-m1-t2" },
      { q: "How do you read a CSV in pandas?", a: "pd.read_csv(\"file.csv\")", topic: "ds-m1-t3" }
    ]},
    { id: "ds-int-sql", title: "SQL", questions: [
      { q: "Write a query to find the second-highest salary.", a: "SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);", topic: "ds-m2-t2" },
      { q: "What is the difference between INNER and LEFT JOIN?", a: "INNER keeps matching rows from both tables; LEFT keeps all left-table rows with NULL where no match.", topic: "ds-m2-t2" }
    ]},
    { id: "ds-int-stats", title: "Statistics", questions: [
      { q: "What is the difference between mean and median?", a: "Mean is the average; median is the middle value when sorted and is robust to outliers.", topic: "ds-m3-t3" },
      { q: "What is a p-value?", a: "The probability of observing results at least as extreme under the null hypothesis; small p-values reject the null.", topic: "ds-m3-t3" }
    ]},
    { id: "ds-int-probability", title: "Probability", questions: [
      { q: "State Bayes' theorem.", a: "P(A|B) = P(B|A) * P(A) / P(B)", topic: "ds-m3-t3" }
    ]},
    { id: "ds-int-numpy", title: "NumPy", questions: [
      { q: "How do you create a 3x3 identity matrix?", a: "np.eye(3)", topic: "ds-m1-t2" }
    ]},
    { id: "ds-int-pandas", title: "Pandas", questions: [
      { q: "How do you handle missing values in a DataFrame?", a: "df.dropna() removes missing rows; df.fillna(value) replaces them.", topic: "ds-m3-t1" }
    ]},
    { id: "ds-int-viz", title: "Data Visualization", questions: [
      { q: "When use a histogram vs a box plot?", a: "Histogram shows distribution of one variable; box plot compares distributions across groups and shows outliers.", topic: "ds-m5-t1" }
    ]},
    { id: "ds-int-ml", title: "Machine Learning", questions: [
      { q: "What is overfitting?", a: "A model learns training data too well, including noise, and performs poorly on new data.", topic: "ds-m4-t3" },
      { q: "What is the difference between classification and regression?", a: "Classification predicts discrete categories; regression predicts continuous values.", topic: "ds-m4-t3" }
    ]},
    { id: "ds-int-eval", title: "Model Evaluation", questions: [
      { q: "What are precision and recall?", a: "Precision = TP/(TP+FP); Recall = TP/(TP+FN).", topic: "ds-m4-t3" }
    ]},
    { id: "ds-int-scenario", title: "Scenario-Based", questions: [
      { q: "Your model has 99% accuracy but the positive class is rare. What do you check?", a: "Check precision, recall, F1 and confusion matrix; accuracy is misleading for imbalanced data.", topic: "ds-m4-t3" }
    ]}
  ]
};

/* Hackathons */
var hackathons = {
  title: "Hackathons & Practical Experience",
  verified: [],
  preparation: [
    { id: "hack-prep-1", title: "Pick a focused problem", desc: "Solve one real problem well rather than many features poorly." },
    { id: "hack-prep-2", title: "Form a balanced team", desc: "Combine frontend, backend and data skills where possible." },
    { id: "hack-prep-3", title: "Time-box each stage", desc: "Allocate time for ideation, building, testing and presentation." },
    { id: "hack-prep-4", title: "Use familiar tools", desc: "A hackathon is not the time to learn an entirely new stack." },
    { id: "hack-prep-5", title: "Prepare a 3-minute demo", desc: "Show the problem, the solution and the output clearly." }
  ],
  projectIdeas: [
    { subject: "cc", title: "Serverless expense tracker", desc: "A cloud function that stores expenses in object storage and serves a dashboard." },
    { subject: "cc", title: "Multi-region backup tool", desc: "Copies objects between two cloud regions on a schedule." },
    { subject: "ds", title: "Real-time sentiment dashboard", desc: "Streams text, runs sentiment analysis and visualizes results." },
    { subject: "ds", title: "Student performance predictor", desc: "Predicts final grades from midterm and attendance data." }
  ],
  teamTips: [
    "Assign clear roles: presenter, coder, tester, researcher.",
    "Commit code frequently with descriptive messages.",
    "Keep a shared document of decisions and blockers."
  ],
  problemSolving: [
    "Read the problem statement twice before coding.",
    "Break the problem into small, testable pieces.",
    "Build a minimum working version first, then improve."
  ],
  submissionChecklist: [
    "Code is in a public repository.",
    "README explains how to run the project.",
    "Demo video or screenshots are included.",
    "All team members can present the project."
  ],
  presentationGuidance: [
    "Start with the problem, not the technology.",
    "Show a live demo or screenshots within the first two minutes.",
    "End with what you learned and next steps."
  ]
};

/* Make all new data available to the app and Node tests. */
window.dsModules = dsModules;
window.dsResources = dsResources;
window.ccTopics = ccTopics;
window.ccTopicDetails = ccTopicDetails;
window.ccSkills = ccSkills;
window.dsSkills = dsSkills;
window.ccPath = ccPath;
window.dsPath = dsPath;
window.ccCareers = ccCareers;
window.dsCareers = dsCareers;
window.ccProjects = ccProjects;
window.dsProjects = dsProjects;
window.ccInterviews = ccInterviews;
window.dsInterviews = dsInterviews;
window.hackathons = hackathons;

if (typeof module !== "undefined" && module.exports) {
  module.exports = { laboratory, labMeta, student, social, experiments, modules, tools, resources, projects, cloudComputing, dsModules, dsResources, ccTopics, ccTopicDetails, ccSkills, dsSkills, ccPath, dsPath, ccCareers, dsCareers, ccProjects, dsProjects, ccInterviews, dsInterviews, hackathons };
}
