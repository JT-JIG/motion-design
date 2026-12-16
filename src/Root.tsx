import React from "react";
import {Composition} from "remotion";
import {MoonPay} from "./moonpay/MoonPay";
export const Root=()=>(<Composition id="MoonPay" component={MoonPay} durationInFrames={960} fps={30} width={1920} height={1080}/>);
