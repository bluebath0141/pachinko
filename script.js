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

function initializeSymbol(symbols)
{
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
        ["┏━━┓", "┃┏┓┃", "┗┛┃┃", "　　┃┃", "　　┃┃", "　　┗┛"],
        ["　　　　", "　　　　", "　　　　", "　　　　", "　　　　", "　　　　"]
    ]

    rollArea.textContent = `│${symbolData[symbols[1]][1]}│${symbolData[symbols[2]][1]}│${symbolData[symbols[3]][1]}│`+
        `\n│${symbolData[symbols[1]][2]}│${symbolData[symbols[2]][2]}│${symbolData[symbols[3]][2]}│`+
        `\n│${symbolData[symbols[1]][3]}│${symbolData[symbols[2]][3]}│${symbolData[symbols[3]][3]}│`+
        `\n│${symbolData[symbols[1]][4]}│${symbolData[symbols[2]][4]}│${symbolData[symbols[3]][4]}│`+
        `\n│${symbolData[symbols[1]][5]}│${symbolData[symbols[2]][5]}│${symbolData[symbols[3]][5]}│`+
        `\n│${symbolData[symbols[1]][6]}│${symbolData[symbols[2]][6]}│${symbolData[symbols[3]][6]}│`;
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
            const symbols = new Set();

            while (symbols.size < 3)
            {
                symbols.add(Math.floor(Math.random() * 8));
            }
    }

    return symbols;
}

function symbolRoll(rollType, symbols)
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

initializeStatus();
initializeSymbol((7, 7, 7));
initializeHold();
main();
roll();

mainButton.addEventListener("click", mainButton_Click);
rentButton.addEventListener("click", rentButton_Click);
creditButton.addEventListener("click", creditButton_Click);
fireButton.addEventListener("click", fireButton_Click);