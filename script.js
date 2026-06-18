document.addEventListener("DOMContentLoaded",function(){
    const investmentInput = document.getElementById("investment");
const interestRateInput=document.getElementById("interest-rate");
const timeperiodInput=document.getElementById("time-period");
investmentInput.addEventListener("input",function(){
   updatedInvestment(this.value);
});
timeperiodInput.addEventListener("input",function(){
   updatedTimePeriodValue(this.value);
});
interestRateInput.addEventListener("input",function(){
   updatedInterestValue(this.value);
});
function updatedInvestment(){
    document.getElementById("investment-value").innerText='${parseFloat(value).toLocalString('en-IN')}';
}
function updatedInterestValue(){
    document.getElementById("interest-rate-value").innerText='${parseFloat(value).toFixed(1)}%';
}
function updatedTimePeriodValue(){
    document.getElementById("time-period-value").innerText=value;
}
function calculator(){
    const p=parseFloat(document.getElementById("investment").value);
    const r=parseFloat(document.getElementById("interest-rate").value);
    const t=parseFloat(document.getElementById("time-period").value);
    const n=4;
    const total=p*Math.pow((1+(r/100)/n),n*t);
    const i=total-p;
    document.getElementById("invested-amount").innerText=`${p.toLocaleString('en-IN')}';
    document.getElementById("estimated-return").innerText='${Math.round(i).toLocaleString('en-IN)}';
        document.getElementById("toatl-value").innerText='${Math.round(total).toLocaleString('en-IN)}';
    )}
}
})