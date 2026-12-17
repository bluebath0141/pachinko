const statusArea = document.getElementById("statusArea");
const rollArea = document.getElementById("rollArea");
const holdArea = document.getElementById("holdArea");
const logArea = document.getElementById("logArea");
const mainButton = document.getElementById("mainButton");
const rentButton = document.getElementById("rentButton");
const creditButton = document.getElementById("creditButton");
const fireButton = document.getElementById("fireButton");

// 変数
let credit = 0;
let balls = 0;
let count = 0;
let countTotal = 0;
let countBonus = 0;
let mode = 0;
let fireStatus = false;
let addBallsLog = "";
let holdList = [];
let holdIconList = [];

function initializeStatus()
{
    statusArea.textContent = `=== STATUS ===============================================================`+
        `\nCREDIT : ${credit}  /  BALLS : ${balls}  ${addBallsLog}`+
        `\nCOUNT : ${count}  /  TOTAL : ${countTotal}  /  BONUS : ${countBonus}`+
        `\n=== ROLL =================================================================`;
}

function initializeSymbol(curSymbols)
{
    console.log(curSymbols);

    // シンボル
    // https://dekamoji-generator.com/
    const symbolData = [
        ["┏━━┓", "┃┏┓┃", "┃┃┃┃", "┃┃┃┃", "┃┗┛┃", "┗━━┛"],
        ["┏━┓　", "┗┓┃　", "　┃┃　", "　┃┃　", "┏┛┗┓", "┗━━┛"],
        ["┏━━┓", "┗━┓┃", "┏━┛┃", "┃┏━┛", "┃┗━┓", "┗━━┛"],
        ["┏━━┓", "┗━┓┃", "┏━┛┃", "┗━┓┃", "┏━┛┃", "┗━━┛"],
        ["┏┓┏┓", "┃┃┃┃", "┃┗┛┃", "┗━┓┃", "　　┃┃", "　　┗┛"],
        ["┏━━┓", "┃┏━┛", "┃┗━┓", "┗━┓┃", "┏━┛┃", "┗━━┛"],
        ["┏━━┓", "┃┏━┛", "┃┗━┓", "┃┏┓┃", "┃┗┛┃", "┗━━┛"],
        ["┏━━┓", "┃┏┓┃", "┗┛┃┃", "  ┃┃", "  ┃┃", "  ┗┛"],
        ["　　　　", "　　　　", "　　　　", "　　　　", "　　　　", "　　　　"]
    ]

    rollArea.textContent = `│${symbolData[curSymbols[0]][0]}│${symbolData[curSymbols[1]][0]}│${symbolData[curSymbols[2]][0]}│`+
        `\n│${symbolData[curSymbols[0]][1]}│${symbolData[curSymbols[1]][1]}│${symbolData[curSymbols[2]][1]}│`+
        `\n│${symbolData[curSymbols[0]][2]}│${symbolData[curSymbols[1]][2]}│${symbolData[curSymbols[2]][2]}│`+
        `\n│${symbolData[curSymbols[0]][3]}│${symbolData[curSymbols[1]][3]}│${symbolData[curSymbols[2]][3]}│`+
        `\n│${symbolData[curSymbols[0]][4]}│${symbolData[curSymbols[1]][4]}│${symbolData[curSymbols[2]][4]}│`+
        `\n│${symbolData[curSymbols[0]][5]}│${symbolData[curSymbols[1]][5]}│${symbolData[curSymbols[2]][5]}│`;
}

function initializeHold()
{
    const holdTrue = "[◇]";
    const holdFalse = "[ー]";

    for (let i=0; i<5; i++)
    {
        if (i+1 <= holdList.length)
        {
            holdIconList[i] = holdTrue;
        }
        else
        {
            holdIconList[i] = holdFalse;
        }
    }

    holdArea.textContent = `=== HOLD =================================================================`+
        `\nHOLD : ${holdList.length}  /  ${holdIconList[0]} - ${holdIconList[1]} - ${holdIconList[2]} - ${holdIconList[3]} - ${holdIconList[4]}`+
        `\n==========================================================================`;
}

function sleep(ms)
{
    return new Promise(resolve => setTimeout(resolve, ms));
}

function getRandomInt()
{
    return Math.floor(Math.random() * 65536);
}

function writeLog(message)
{
    const log = document.createElement("div");
    const time = new Date().toLocaleTimeString("ja-JP");

    log.textContent = message;

    logArea.prepend(log);
    logArea.scrollTop = 0;
}

async function addBalls(value)
{
    balls += value;
    addBallsLog = `+${value}`;
    timeCount = 3;

    while (timeCount > 0)
    {
        timeCount -= 1;
        initializeStatus();
        await sleep(1000);
    }

    addBallsLog = "";
    initializeStatus();
}

function showSymbol(rollType)
{
    switch (rollType)
    {
        case 2:
            const curSymbols = new Set();

            while (curSymbols.size < 3)
            {
                curSymbols.add(Math.floor(Math.random() * 8));
            }
    }

    return curSymbols;
}

function symbolRoll(rollType, curSymbols)
{

}

function mainButton_Click()
{
    writeLog("ボタンがクリックされました");
    initializeStatus();
}

function rentButton_Click()
{
    if (credit >= 500)
    {
        const oldCredit = credit;
        const oldBalls = balls;
        credit -= 500;
        addBalls(125);

        writeLog("=========================");
        writeLog(` - BALLS  : ${oldBalls} -> ${balls}`);
        writeLog(` - CREDIT : ${oldCredit} -> ${credit}`);
        writeLog("=== RENT BALLS ==========");
    }
    else
    {
        writeLog("[ERROR] OUT OF CREDIT!");
    }

    initializeStatus();
}

function creditButton_Click()
{
    const oldCredit = credit;
    credit += 1000;

    writeLog("=========================");
    writeLog(` - CREDIT : ${oldCredit} -> ${credit}`);
    writeLog("=== INSERT CREDIT ========");

    initializeStatus();
}

function fireButton_Click()
{
    fireStatus = !fireStatus;

    if (fireStatus)
    {
        writeLog("[LOG] FIRING ON");
    }
    else
    {
        writeLog("[LOG] FIRING OFF")
    }
    
}

function leftShot()
{
    const shot = getRandomInt();

    if (shot < 4719)
    {
        addBalls(1);

        if (holdList.length < 5)
        {
            holdList.push(getRandomInt());
            initializeHold();
        }
    }
    else if (shot < 5703)
    {
        addBalls(5);
    }
}

function fire()
{
    if (balls > 0)
    {
        balls -= 1;

        switch (mode)
        {
            case 0:
                leftShot();
        }
    }
    else
    {
        writeLog("[ERROR] OUT OF BALLS!");
        fireButton_Click();
    }

    
    initializeStatus();
}

async function roll()
{
    while (true)
    {
        if (holdList.length > 0)
        {
            const result = holdList[0];

            count += 1;
            countTotal += 1;

            if (result < 6)
            {
                writeLog("+3000 大当たり +ST");
            }
            else if (result < 123)
            {
                writeLog("+600 大当たり +ST");
            }
            else if (result < 188)
            {
                writeLog("+600 大当たり");
            }
            else
            {
                const symbol = symbolRoll(2);
                writeLog(`${showSymbol[0]} ${showSymbol[1]} ${showSymbol[2]}`);
            }

            holdList.splice(0, 1);
            initializeHold();
            initializeStatus();
        }

        await sleep(3000);
    }
}

async function main()
{
    while (true)
    {
        if (fireStatus)
        {
            fire();
        }

        await sleep(600);
    }
}

writeLog("b1.08");
initializeStatus();
initializeSymbol([7, 7, 7]);
initializeHold();
main();
roll();

mainButton.addEventListener("click", mainButton_Click);
rentButton.addEventListener("click", rentButton_Click);
creditButton.addEventListener("click", creditButton_Click);
fireButton.addEventListener("click", fireButton_Click);