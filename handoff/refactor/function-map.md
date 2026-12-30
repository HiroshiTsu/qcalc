# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,840、ページの関数の一番上の関数 1,833、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25013 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33350 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32345 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26448 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5932 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34275 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24757 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27903 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30107 | 223 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15055 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37148 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18465 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27118 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23842 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9900 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21148 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35433 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22835 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21920 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18688 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12436 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23634 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31938 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28344 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19252 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35124 | 146 | tools | 0480-tools-1.js |
| revShells | 17944 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18208 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5230 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15759 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12606 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2884 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1955 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11641 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2445 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28525 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9027 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28664 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32217 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2240 | 8 | 2 | setPage, settingsChanged |
| sugData | 13796 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39364 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5854 | 4 | 2 | commit, commitWork |
| stopping | 5854 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39429 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3687 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5854 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13117 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13796 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38047 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38669 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 30 | 1 | applyNumFmt |
| engineReady | 3687 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2445 | 6 | 1 | applyDualKeys |
| rpnKeys | 2404 | 5 | 1 | buildKeypad |
| digitsSeen | 29516 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| histTouching | 1978 | 3 | 1 | histTouchEnd |
| pinch | 2089 | 3 | 1 | bindPinch |
| engineName | 37559 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2559 | 2 | 1 | progBand |
| rpnEl | 2759 | 2 | 1 | rpnPaint |
| previewTimer | 3687 | 2 | 1 | exprChanged |
| busyTimer | 5854 | 2 | 1 | commitWork |
| flashTimer | 6225 | 2 | 1 | flashRecorded |
| iRad | 16174 | 2 | 1 | computeCurveSolid |
| engineError | 37559 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |
| tapRef | 1962 | 1 | 1 | insertResult |
| liveRes | 1963 | 1 | 1 | showPreview |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 600 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 895 | 1 | — | 0040-settings.js |
| clampText | 896 | 1 | — | 0040-settings.js |
| textFactor | 897 | 1 | — | 0040-settings.js |
| textScale | 898 | 1 | — | 0040-settings.js |
| histScale | 899 | 1 | — | 0040-settings.js |
| wrapMode | 907 | 1 | — | 0040-settings.js |
| wrapChars | 908 | 1 | — | 0040-settings.js |
| applyWrap | 909 | 5 | — | 0040-settings.js |
| applyTextSize | 918 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 934 | 5 | refitT | 0040-settings.js |
| setTextFactor | 941 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1017 | 4 | — | 0050-number-format.js |
| localeFormat | 1024 | 11 | — | 0050-number-format.js |
| groupLike | 1042 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1057 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1099 | 14 | — | 0050-number-format.js |
| isDigit | 1113 | 1 | — | 0050-number-format.js |
| dotInComma | 1115 | 1 | — | 0050-number-format.js |
| ungroupDots | 1121 | 5 | — | 0050-number-format.js |
| unApart | 1129 | 1 | — | 0050-number-format.js |
| toInternal | 1130 | 12 | — | 0050-number-format.js |
| basedPoint | 1143 | 1 | — | 0050-number-format.js |
| toDisplay | 1148 | 1 | — | 0050-number-format.js |
| answerDisplay | 1150 | 1 | — | 0050-number-format.js |
| withSigns | 1151 | 7 | — | 0050-number-format.js |
| displayed | 1158 | 8 | — | 0050-number-format.js |
| mathSource | 1183 | 13 | — | 0050-number-format.js |
| commaMath | 1197 | 17 | — | 0050-number-format.js |
| decSign | 1215 | 1 | — | 0050-number-format.js |
| digitSpaces | 1227 | 27 | — | 0050-number-format.js |
| groupedRun | 1257 | 11 | — | 0050-number-format.js |
| barsProblem | 1271 | 5 | — | 0050-number-format.js |
| givenExpr | 1278 | 4 | — | 0050-number-format.js |
| formatProblem | 1283 | 39 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1335 | 8 | — | 0060-pro.js |
| proOffered | 1343 | 1 | — | 0060-pro.js |
| hasPro | 1344 | 1 | — | 0060-pro.js |
| proGate | 1415 | 6 | — | 0060-pro.js |
| maxPrecision | 1421 | 1 | — | 0060-pro.js |
| try3dLeft | 1431 | 4 | — | 0060-pro.js |
| can3d | 1435 | 1 | — | 0060-pro.js |
| may3d | 1437 | 1 | — | 0060-pro.js |
| open3dOk | 1439 | 6 | — | 0060-pro.js |
| startTry3d | 1445 | 6 | — | 0060-pro.js |
| endTry3d | 1452 | 7 | — | 0060-pro.js |
| showTry3d | 1459 | 1 | — | 0060-pro.js |
| trycadLeft | 1464 | 1 | — | 0060-pro.js |
| trycadMark | 1468 | 1 | — | 0060-pro.js |
| trycadWasOn | 1469 | 1 | — | 0060-pro.js |
| cadOk | 1470 | 12 | — | 0060-pro.js |
| endTrycad | 1482 | 6 | — | 0060-pro.js |
| left3d | 1490 | 6 | — | 0060-pro.js |
| reviewApi | 1520 | 4 | — | 0060-pro.js |
| reviewRec | 1524 | 1 | — | 0060-pro.js |
| installTime | 1532 | 6 | — | 0060-pro.js |
| reviewWhy | 1539 | 22 | — | 0060-pro.js |
| reviewMoment | 1562 | 6 | — | 0060-pro.js |
| askReview | 1568 | 6 | — | 0060-pro.js |
| reviewNote | 1574 | 1 | — | 0060-pro.js |
| noteUse | 1580 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1585 | 9 | — | 0060-pro.js |
| reviewDone | 1595 | 7 | — | 0060-pro.js |
| decimalsOnly | 1609 | 1 | — | 0060-pro.js |
| withFraction | 1611 | 1 | — | 0060-pro.js |
| optsFor | 1612 | 4 | — | 0060-pro.js |
| addNotes | 1619 | 4 | — | 0060-pro.js |
| exactBeside | 1626 | 4 | — | 0060-pro.js |
| plainerForms | 1630 | 19 | — | 0060-pro.js |
| engineOpts | 1649 | 7 | — | 0060-pro.js |
| timeLimit | 1681 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1699 | 14 | — | 0070-history.js |
| histLineCheck | 1741 | 16 | — | 0070-history.js |
| validAnsNo | 1757 | 1 | — | 0070-history.js |
| histNoOf | 1775 | 1 | — | 0070-history.js |
| numberLines | 1778 | 6 | histNo | 0070-history.js |
| ansSkip | 1793 | 1 | — | 0070-history.js |
| setAnsNos | 1802 | 4 | ansNos | 0070-history.js |
| ansOf | 1808 | 13 | — | 0070-history.js |
| ansFollowHistory | 1823 | 9 | — | 0070-history.js |
| ansOfNow | 1833 | 7 | — | 0070-history.js |
| keepAsAns | 1842 | 15 | — | 0070-history.js |
| ansAgain | 1857 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1880 | 6 | — | 0070-history.js |
| ansNowAt | 1887 | 6 | — | 0070-history.js |
| toAsk | 1908 | 1 | — | 0070-history.js |
| askUses | 1909 | 16 | — | 0070-history.js |
| saveHistoryNow | 1926 | 1 | — | 0070-history.js |
| trimHistory | 1929 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1988 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1994 | 1 | — | 0080-elements-1.js |
| histUser | 1995 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1996 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2022 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2063 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2069 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2090 | 1 | — | 0080-elements-1.js |
| pinchApply | 2093 | 9 | — | 0080-elements-1.js |
| freezeLong | 2106 | 9 | — | 0080-elements-1.js |
| thawLong | 2115 | 1 | — | 0080-elements-1.js |
| bindPinch | 2116 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2226 | 1 | — | 0080-elements-1.js |
| makeKey | 2265 | 46 | — | 0080-elements-1.js |
| bindPress | 2314 | 25 | — | 0080-elements-1.js |
| openVarPop | 2342 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2354 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2360 | 1 | — | 0080-elements-1.js |
| symPage | 2364 | 23 | — | 0080-elements-1.js |
| symFields | 2388 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2405 | 36 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2447 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2470 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2471 | 12 | — | 0080-elements-1.js |
| setPage | 2483 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2496 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2509 | 9 | — | 0080-elements-1.js |
| progOn | 2529 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2530 | 4 | — | 0080-elements-1.js |
| progType | 2535 | 7 | — | 0080-elements-1.js |
| progInt | 2543 | 5 | — | 0080-elements-1.js |
| progParts | 2548 | 11 | — | 0080-elements-1.js |
| progBand | 2560 | 10 | progEl | 0080-elements-1.js |
| progSave | 2570 | 1 | — | 0080-elements-1.js |
| rpnClean | 2586 | 10 | — | 0080-elements-1.js |
| rpnItem | 2597 | 8 | — | 0080-elements-1.js |
| rpnLine | 2606 | 1 | — | 0080-elements-1.js |
| rpnFill | 2608 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2615 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2622 | 1 | — | 0080-elements-1.js |
| rpnSave | 2624 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2625 | 1 | — | 0080-elements-1.js |
| rpnKey | 2629 | 7 | — | 0080-elements-1.js |
| rpnArg | 2639 | 14 | — | 0080-elements-1.js |
| rpnWork | 2656 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2666 | 1 | — | 0080-elements-1.js |
| rpnTake | 2667 | 16 | — | 0080-elements-1.js |
| rpnOp | 2683 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2708 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2719 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2730 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2736 | 7 | — | 0080-elements-1.js |
| rpnShown | 2747 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2760 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2789 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2792 | 6 | — | 0080-elements-1.js |
| progRefresh | 2799 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2804 | 37 | — | 0080-elements-1.js |
| stepArrow | 2844 | 1 | — | 0080-elements-1.js |
| setExpr | 2876 | 5 | — | 0080-elements-1.js |
| nfOpts | 2885 | 1 | — | 0080-elements-1.js |
| tgt | 2889 | 1 | — | 0080-elements-1.js |
| boxed | 2889 | 1 | — | 0080-elements-1.js |
| targetChanged | 2892 | 1 | — | 0080-elements-1.js |
| boxSelected | 2894 | 1 | — | 0080-elements-1.js |
| stepOver | 2896 | 1 | — | 0080-elements-1.js |
| insert | 2897 | 38 | — | 0080-elements-1.js |
| naturalKey | 2940 | 17 | — | 0080-elements-1.js |
| naturalMove | 2959 | 11 | — | 0080-elements-1.js |
| mlOn | 2978 | 1 | — | 0080-elements-1.js |
| mlSetup | 2988 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3019 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3021 | 1 | — | 0080-elements-1.js |
| mlFromField | 3025 | 22 | — | 0080-elements-1.js |
| mlPlain | 3047 | 5 | — | 0080-elements-1.js |
| mlChanged | 3054 | 9 | — | 0080-elements-1.js |
| mlText | 3063 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3064 | 2 | — | 0080-elements-1.js |
| mlWords | 3067 | 5 | — | 0080-elements-1.js |
| mlInsert | 3073 | 15 | — | 0080-elements-1.js |
| mlAction | 3089 | 8 | — | 0080-elements-1.js |
| action | 3097 | 87 | — | 0080-elements-1.js |
| toggleKeyboard | 3185 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3299 | 14 | — | 0080-elements-1.js |
| autosize | 3313 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3335 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3342 | 15 | — | 0080-elements-1.js |
| revealX | 3357 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3380 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3419 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3420 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3456 | 1 | — | 0086-key-modes.js |
| kmParen | 3458 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3464 | 5 | — | 0086-key-modes.js |
| kmBuild | 3469 | 12 | — | 0086-key-modes.js |
| firstModes | 3490 | 5 | — | 0086-key-modes.js |
| kmTitle | 3503 | 1 | — | 0086-key-modes.js |
| kmChoose | 3504 | 5 | — | 0086-key-modes.js |
| kmSet | 3509 | 5 | — | 0086-key-modes.js |
| kmSync | 3515 | 24 | — | 0086-key-modes.js |
| kmLeave | 3540 | 1 | — | 0086-key-modes.js |
| focusExpr | 3541 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3555 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3575 | 9 | — | 0090-elements-2.js |
| givenRead | 3591 | 61 | — | 0090-elements-2.js |
| stopped | 3653 | 1 | — | 0090-elements-2.js |
| partOnly | 3655 | 14 | — | 0090-elements-2.js |
| leftOver | 3670 | 4 | — | 0090-elements-2.js |
| normalizeField | 3677 | 7 | — | 0090-elements-2.js |
| draftNow | 3689 | 1 | — | 0090-elements-2.js |
| syncTyping | 3730 | 1 | — | 0090-elements-2.js |
| widthsNow | 3735 | 1 | — | 0090-elements-2.js |
| exprChanged | 3738 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3762 | 1 | — | 0090-elements-2.js |
| asRead | 3763 | 1 | — | 0090-elements-2.js |
| treeProblem | 3771 | 30 | — | 0090-elements-2.js |
| isOpen | 3802 | 1 | — | 0090-elements-2.js |
| updateMathView | 3806 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3839 | 9 | — | 0090-elements-2.js |
| mathMarks | 3851 | 9 | — | 0090-elements-2.js |
| naturalSource | 3866 | 8 | — | 0090-elements-2.js |
| revealAt | 3874 | 10 | — | 0090-elements-2.js |
| revealIn | 3885 | 5 | — | 0090-elements-2.js |
| inputNotes | 3936 | 72 | — | 0090-elements-2.js |
| withNotes | 4010 | 10 | — | 0090-elements-2.js |
| previewFor | 4022 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4047 | 9 | — | 0090-elements-2.js |
| previewRefs | 4059 | 9 | — | 0090-elements-2.js |
| stopPreview | 4070 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4071 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4110 | 17 | — | 0090-elements-2.js |
| resultOf | 4129 | 1 | — | 0090-elements-2.js |
| shownText | 4130 | 6 | — | 0090-elements-2.js |
| displayResult | 4136 | 7 | — | 0090-elements-2.js |
| typedAgain | 4147 | 5 | — | 0090-elements-2.js |
| copyResultText | 4152 | 5 | — | 0090-elements-2.js |
| latexOf | 4160 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4194 | 20 | — | 0090-elements-2.js |
| ungroupText | 4216 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4222 | 4 | — | 0090-elements-2.js |
| resultText | 4226 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4237 | 40 | — | 0090-elements-2.js |
| supText | 4290 | 1 | — | 0090-elements-2.js |
| topApprox | 4292 | 13 | — | 0090-elements-2.js |
| answerWords | 4308 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4316 | 1 | — | 0090-elements-2.js |
| solved | 4317 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4320 | 1 | — | 0090-elements-2.js |
| resultLines | 4330 | 7 | — | 0090-elements-2.js |
| hasUnits | 4338 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4346 | 7 | — | 0090-elements-2.js |
| numberNodes | 4356 | 41 | — | 0090-elements-2.js |
| plainInto | 4398 | 14 | — | 0090-elements-2.js |
| groupText | 4418 | 14 | — | 0090-elements-2.js |
| mathWords | 4436 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4500 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4531 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4568 | 13 | — | 0090-elements-2.js |
| showResult | 4582 | 9 | — | 0090-elements-2.js |
| nearFit | 4591 | 12 | — | 0090-elements-2.js |
| showOnly | 4603 | 20 | — | 0090-elements-2.js |
| showReply | 4623 | 1 | — | 0090-elements-2.js |
| fitLines | 4626 | 37 | — | 0090-elements-2.js |
| isMathWord | 4666 | 1 | — | 0090-elements-2.js |
| mathResult | 4669 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4884 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4885 | 6 | — | 0090-elements-2.js |
| argName | 4971 | 8 | — | 0090-elements-2.js |
| argNames | 4979 | 1 | — | 0090-elements-2.js |
| kindText | 4980 | 7 | — | 0090-elements-2.js |
| lineMessage | 4990 | 1 | — | 0090-elements-2.js |
| localMessage | 4991 | 1 | — | 0090-elements-2.js |
| engineMessage | 4992 | 16 | — | 0090-elements-2.js |
| sayable | 5016 | 1 | — | 0090-elements-2.js |
| POLE | 5017 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5018 | 1 | — | 0090-elements-2.js |
| typedCall | 5020 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5024 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5035 | 1 | — | 0100-giac-1.js |
| casKind | 5039 | 4 | — | 0100-giac-1.js |
| lateReply | 5043 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5045 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5058 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5059 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5069 | 7 | — | 0100-giac-1.js |
| casHint | 5077 | 13 | — | 0100-giac-1.js |
| casLoad | 5093 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5097 | 9 | — | 0100-giac-1.js |
| casFailText | 5108 | 1 | — | 0100-giac-1.js |
| casPlain | 5115 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5116 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5121 | 6 | — | 0100-giac-1.js |
| casChecks | 5130 | 1 | — | 0100-giac-1.js |
| casSame | 5131 | 1 | — | 0100-giac-1.js |
| casClose | 5131 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5132 | 1 | — | 0100-giac-1.js |
| casCheck | 5132 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5139 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5169 | 21 | — | 0100-giac-1.js |
| casAngled | 5195 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5201 | 16 | — | 0100-giac-1.js |
| casSigned | 5220 | 9 | — | 0100-giac-1.js |
| casTry | 5230 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5378 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5401 | 65 | — | 0100-giac-1.js |
| whyNone | 5467 | 6 | — | 0100-giac-1.js |
| topArgs | 5474 | 10 | — | 0100-giac-1.js |
| orderNote | 5486 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5489 | 1 | — | 0100-giac-1.js |
| engineForm | 5490 | 1 | — | 0100-giac-1.js |
| exactAgain | 5501 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5512 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5550 | 15 | — | 0100-giac-1.js |
| quantityName | 5565 | 1 | — | 0100-giac-1.js |
| dimText | 5567 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5579 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5589 | 11 | — | 0100-giac-1.js |
| targetOf | 5601 | 19 | — | 0100-giac-1.js |
| dimSum | 5621 | 1 | — | 0100-giac-1.js |
| powersOf | 5622 | 1 | — | 0100-giac-1.js |
| sourceOf | 5624 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5643 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5644 | 1 | — | 0100-giac-1.js |
| otherKind | 5645 | 1 | — | 0100-giac-1.js |
| nearKind | 5648 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5706 | 25 | — | 0100-giac-1.js |
| showPreview | 5739 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5749 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5750 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5751 | 39 | — | 0100-giac-1.js |
| inchHint | 5793 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5807 | 1 | — | 0100-giac-1.js |
| symbolNote | 5810 | 21 | — | 0100-giac-1.js |
| inNote | 5832 | 4 | — | 0100-giac-1.js |
| inchNote | 5836 | 10 | — | 0100-giac-1.js |
| cutMessage | 5847 | 6 | — | 0100-giac-1.js |
| STARTING | 5854 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5869 | 1 | — | 0100-giac-1.js |
| fieldStep | 5870 | 1 | — | 0100-giac-1.js |
| later | 5871 | 1 | — | 0100-giac-1.js |
| waits | 5872 | 1 | — | 0100-giac-1.js |
| commit | 5893 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5912 | 5 | — | 0100-giac-1.js |
| unanswered | 5919 | 7 | — | 0100-giac-1.js |
| exactCame | 5929 | 3 | — | 0100-giac-1.js |
| commitWork | 5932 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6217 | 1 | — | 0100-giac-1.js |
| keptStale | 6218 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6222 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6226 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6237 | 11 | — | 0100-giac-1.js |
| keepLine | 6248 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6289 | 20 | — | 0100-giac-1.js |
| releaseKept | 6311 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6344 | 1 | — | 0100-giac-1.js |
| keptCut | 6351 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6402 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6427 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6460 | 16 | — | 0100-giac-1.js |
| definitionKept | 6478 | 23 | — | 0100-giac-1.js |
| definitionMade | 6501 | 11 | — | 0100-giac-1.js |
| setInput | 6512 | 13 | — | 0100-giac-1.js |
| hasAns | 6531 | 1 | — | 0110-giac-2.js |
| ansResolved | 6532 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6553 | 7 | — | 0110-giac-2.js |
| announce | 6585 | 7 | — | 0110-giac-2.js |
| formBoxes | 6618 | 1 | — | 0110-giac-2.js |
| cfRow | 6620 | 1 | — | 0110-giac-2.js |
| cfCol | 6621 | 1 | — | 0110-giac-2.js |
| cfOp | 6622 | 1 | — | 0110-giac-2.js |
| cfBig | 6623 | 1 | — | 0110-giac-2.js |
| cfT | 6624 | 1 | — | 0110-giac-2.js |
| cfLbl | 6625 | 1 | — | 0110-giac-2.js |
| textWidth | 6725 | 1 | — | 0110-giac-2.js |
| cfTeX | 6727 | 1 | — | 0110-giac-2.js |
| renderTeX | 6728 | 4 | — | 0110-giac-2.js |
| scanBox | 6736 | 11 | — | 0110-giac-2.js |
| boxText | 6748 | 5 | — | 0110-giac-2.js |
| asUnknown | 6756 | 5 | — | 0110-giac-2.js |
| formUnknown | 6764 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6766 | 9 | — | 0110-giac-2.js |
| formVar | 6776 | 5 | — | 0110-giac-2.js |
| formValue | 6781 | 10 | — | 0110-giac-2.js |
| eqNames | 6792 | 4 | — | 0110-giac-2.js |
| countEq | 6796 | 1 | — | 0110-giac-2.js |
| formProblems | 6798 | 36 | — | 0110-giac-2.js |
| formMissing | 6835 | 9 | — | 0110-giac-2.js |
| openForm | 6845 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6968 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7030 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7054 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7104 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7108 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7143 | 7 | — | 0110-giac-2.js |
| showCellPos | 7150 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7155 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7184 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7194 | 1 | — | 0110-giac-2.js |
| buildEquations | 7195 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7229 | 2 | — | 0110-giac-2.js |
| removeEquation | 7231 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7242 | 6 | — | 0110-giac-2.js |
| eqSide | 7249 | 5 | — | 0110-giac-2.js |
| solveExpr | 7254 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7268 | 4 | — | 0110-giac-2.js |
| closeForm | 7272 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7284 | 4 | — | 0110-giac-2.js |
| focusBox | 7291 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7300 | 11 | — | 0110-giac-2.js |
| formEnter | 7314 | 17 | — | 0110-giac-2.js |
| formChanged | 7331 | 68 | — | 0110-giac-2.js |
| revealResult | 7403 | 14 | — | 0110-giac-2.js |
| formInsert | 7418 | 16 | — | 0110-giac-2.js |
| formCalculate | 7434 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7467 | 8 | — | 0110-giac-2.js |
| formRestore | 7475 | 8 | — | 0110-giac-2.js |
| formRemember | 7484 | 19 | — | 0110-giac-2.js |
| keepDraft | 7506 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7511 | 5 | — | 0110-giac-2.js |
| formStep | 7517 | 14 | — | 0110-giac-2.js |
| formClear | 7531 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7542 | 23 | — | 0110-giac-2.js |
| matrixCells | 7566 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7576 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7589 | 8 | — | 0110-giac-2.js |
| tableIn | 7606 | 18 | — | 0110-giac-2.js |
| splitRow | 7624 | 1 | — | 0110-giac-2.js |
| pasteValue | 7640 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7648 | 10 | — | 0110-giac-2.js |
| pastedValues | 7659 | 7 | — | 0110-giac-2.js |
| pastedCells | 7667 | 8 | — | 0110-giac-2.js |
| pasteText | 7677 | 6 | — | 0110-giac-2.js |
| clipApi | 7686 | 1 | — | 0110-giac-2.js |
| clipShow | 7689 | 4 | — | 0110-giac-2.js |
| clipLook | 7693 | 8 | — | 0110-giac-2.js |
| clipPaste | 7701 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7714 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7783 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7792 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7821 | 27 | — | 0110-giac-2.js |
| parseBlock | 7849 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7863 | 21 | — | 0110-giac-2.js |
| formPaste | 7884 | 28 | — | 0110-giac-2.js |
| splitTop | 7914 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7925 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7968 | 9 | — | 0110-giac-2.js |
| hasX | 7983 | 1 | — | 0110-giac-2.js |
| r6 | 7984 | 1 | — | 0110-giac-2.js |
| eqVars | 7985 | 4 | — | 0110-giac-2.js |
| formGraphable | 7989 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8009 | 12 | — | 0110-giac-2.js |
| around | 8021 | 1 | — | 0110-giac-2.js |
| pairText | 8023 | 1 | — | 0110-giac-2.js |
| formGraph | 8024 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8108 | 11 | — | 0120-giac-3.js |
| plotSystem | 8120 | 15 | — | 0120-giac-3.js |
| matrixRows | 8146 | 15 | — | 0120-giac-3.js |
| graphRoute | 8161 | 39 | — | 0120-giac-3.js |
| graphOf | 8200 | 23 | — | 0120-giac-3.js |
| graphLabel | 8224 | 2 | — | 0120-giac-3.js |
| plottable | 8231 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8240 | 1 | — | 0120-giac-3.js |
| beforeClose | 8242 | 4 | — | 0120-giac-3.js |
| selectBox | 8248 | 17 | — | 0120-giac-3.js |
| firstPart | 8267 | 1 | — | 0120-giac-3.js |
| referenceParts | 8281 | 1 | — | 0120-giac-3.js |
| referenceText | 8282 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8283 | 1 | — | 0120-giac-3.js |
| lineRefs | 8285 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8286 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8313 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8335 | 1 | — | 0120-giac-3.js |
| asValue | 8338 | 1 | — | 0120-giac-3.js |
| refsPut | 8340 | 23 | — | 0120-giac-3.js |
| putAns | 8369 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8380 | 1 | — | 0120-giac-3.js |
| isOwnName | 8391 | 1 | — | 0120-giac-3.js |
| ansApart | 8392 | 1 | — | 0120-giac-3.js |
| ansFixed | 8393 | 12 | — | 0120-giac-3.js |
| ansNot | 8405 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8419 | 1 | — | 0120-giac-3.js |
| hasConstant | 8452 | 4 | — | 0120-giac-3.js |
| rowValue | 8457 | 9 | — | 0120-giac-3.js |
| wrapValue | 8471 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8474 | 7 | — | 0120-giac-3.js |
| roundHowText | 8482 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8488 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8494 | 1 | — | 0120-giac-3.js |
| sureZeros | 8499 | 6 | — | 0120-giac-3.js |
| endsOf | 8506 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8510 | 1 | — | 0120-giac-3.js |
| farFrom | 8512 | 8 | — | 0120-giac-3.js |
| halfUlp | 8521 | 1 | — | 0120-giac-3.js |
| keptValue | 8529 | 11 | — | 0120-giac-3.js |
| applyUnc | 8542 | 1 | — | 0120-giac-3.js |
| settlePM | 8547 | 1 | — | 0120-giac-3.js |
| settleUnc | 8552 | 24 | — | 0120-giac-3.js |
| pmRight | 8593 | 1 | — | 0120-giac-3.js |
| lossKind | 8594 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8609 | 1 | — | 0120-giac-3.js |
| lossFound | 8613 | 18 | — | 0120-giac-3.js |
| settleLoss | 8633 | 35 | — | 0120-giac-3.js |
| lossPreview | 8670 | 6 | — | 0120-giac-3.js |
| decParts | 8678 | 1 | — | 0120-giac-3.js |
| sigDigits | 8680 | 1 | — | 0120-giac-3.js |
| roundSig | 8682 | 1 | — | 0120-giac-3.js |
| decAgree | 8684 | 1 | — | 0120-giac-3.js |
| curPrecision | 8686 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8690 | 1 | — | 0120-giac-3.js |
| ansBack | 8706 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8723 | 1 | — | 0120-giac-3.js |
| bigGet | 8729 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8732 | 1 | — | 0120-giac-3.js |
| bigTried | 8733 | 1 | — | 0120-giac-3.js |
| hpGet | 8734 | 1 | — | 0120-giac-3.js |
| selUnc | 8738 | 5 | — | 0120-giac-3.js |
| lineUsable | 8744 | 1 | — | 0120-giac-3.js |
| refApprox | 8746 | 7 | — | 0120-giac-3.js |
| refineRefs | 8757 | 36 | — | 0120-giac-3.js |
| askExact | 8803 | 8 | — | 0120-giac-3.js |
| askValue | 8811 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8827 | 23 | — | 0120-giac-3.js |
| knowSure | 8852 | 26 | — | 0120-giac-3.js |
| sureRefs | 8879 | 6 | — | 0120-giac-3.js |
| lineAgain | 8890 | 1 | — | 0120-giac-3.js |
| ungrouped | 8891 | 1 | — | 0120-giac-3.js |
| bigExact | 8892 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8933 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8945 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8951 | 4 | — | 0120-giac-3.js |
| insertResult | 8956 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8994 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9003 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9005 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9011 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9012 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9020 | 1 | — | 0120-giac-3.js |
| renderHistory | 9028 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9067 | 6 | — | 0120-giac-3.js |
| drawOlder | 9073 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9090 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9094 | 12 | — | 0120-giac-3.js |
| seenExpr | 9107 | 1 | — | 0120-giac-3.js |
| historyItem | 9109 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9174 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9200 | 16 | — | 0120-giac-3.js |
| oneItems | 9223 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9224 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9225 | 11 | — | 0120-giac-3.js |
| oneLines | 9236 | 19 | — | 0120-giac-3.js |
| edgeFade | 9257 | 6 | — | 0120-giac-3.js |
| fadeSel | 9267 | 1 | — | 0120-giac-3.js |
| fadesIn | 9268 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9281 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9294 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9328 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9350 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9351 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9359 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9394 | 1 | — | 0120-giac-3.js |
| historyMenu | 9395 | 93 | — | 0120-giac-3.js |
| functionOfX | 9490 | 8 | — | 0120-giac-3.js |
| outerParens | 9499 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9514 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9573 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9583 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9595 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9610 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9615 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9628 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9630 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9643 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9646 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9667 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9673 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9674 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9681 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9711 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9712 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9716 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9734 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9852 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9900 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10089 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10152 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10187 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10208 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11322 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11336 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11339 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11345 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11346 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11363 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11367 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11368 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11380 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11390 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11452 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11492 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11625 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11662 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11669 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11670 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11682 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11683 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11684 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11685 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11691 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11720 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11732 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11739 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11755 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11809 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11850 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11859 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11868 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11877 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11887 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11903 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11911 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11917 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11933 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11937 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11949 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11950 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11952 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11955 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11961 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 11977 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11978 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11980 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11987 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12008 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12019 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12030 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12053 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12063 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12073 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12080 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12088 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12089 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12138 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12142 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12154 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12208 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12220 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12238 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12239 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12240 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12240 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12240 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12244 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12255 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12256 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12262 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12279 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12286 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12297 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12305 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12333 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12335 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12349 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12364 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12397 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12411 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12418 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12419 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12431 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12436 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12598 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12608 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12626 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12635 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12656 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12662 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12683 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12689 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12699 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12714 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12747 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12752 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12791 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12819 | 4 | — | 0150-a-line-of-the.js |
| layers | 12823 | 17 | — | 0150-a-line-of-the.js |
| panel | 12842 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12887 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12962 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12993 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13010 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13061 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13091 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13118 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13123 | 14 | — | 0160-examples.js |
| runStarter | 13137 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13147 | 1 | — | 0160-examples.js |
| useExample | 13289 | 4 | — | 0160-examples.js |
| openExamples | 13293 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13329 | 8 | — | 0170-catalogs.js |
| readCatalog | 13344 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13410 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13418 | 7 | — | 0170-catalogs.js |
| catName | 13466 | 1 | — | 0170-catalogs.js |
| openCatalog | 13636 | 67 | — | 0170-catalogs.js |
| localName | 13708 | 8 | — | 0170-catalogs.js |
| catalogRow | 13716 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13756 | 6 | — | 0170-catalogs.js |
| argSep | 13764 | 1 | — | 0170-catalogs.js |
| syntaxText | 13765 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13776 | 4 | — | 0170-catalogs.js |
| useItem | 13780 | 5 | — | 0170-catalogs.js |
| unitText | 13823 | 5 | — | 0170-catalogs.js |
| loadSugData | 13828 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13835 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13863 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13879 | 15 | — | 0170-catalogs.js |
| unitsIn | 13896 | 14 | — | 0170-catalogs.js |
| unitNote | 13910 | 1 | — | 0170-catalogs.js |
| conversionChips | 13950 | 13 | — | 0170-catalogs.js |
| nameChips | 13965 | 40 | — | 0170-catalogs.js |
| unitCategory | 14006 | 4 | — | 0170-catalogs.js |
| showSuggest | 14010 | 11 | — | 0170-catalogs.js |
| applySuggest | 14022 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14048 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14090 | 62 | — | 0170-catalogs.js |
| argContext | 14158 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14176 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14213 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14245 | 1 | — | 0180-plot.js |
| topParts | 14247 | 12 | — | 0180-plot.js |
| topEquals | 14260 | 9 | — | 0180-plot.js |
| polarText | 14270 | 1 | — | 0180-plot.js |
| lineItems | 14272 | 28 | — | 0180-plot.js |
| equal2dKey | 14304 | 1 | — | 0180-plot.js |
| equal2dFor | 14305 | 9 | — | 0180-plot.js |
| plotItems | 14314 | 7 | — | 0180-plot.js |
| itemDefines | 14324 | 1 | — | 0180-plot.js |
| boxKind | 14339 | 1 | — | 0180-plot.js |
| tRange | 14341 | 1 | — | 0180-plot.js |
| sampleCurve | 14343 | 28 | — | 0180-plot.js |
| marchCells | 14373 | 48 | — | 0180-plot.js |
| gridAxis | 14421 | 1 | — | 0180-plot.js |
| computeImplicit | 14423 | 50 | — | 0180-plot.js |
| implicitWindow | 14474 | 8 | — | 0180-plot.js |
| shownExpr | 14485 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14497 | 1 | — | 0190-sliders.js |
| fkLetters | 14500 | 4 | — | 0190-sliders.js |
| sliderLetters | 14504 | 10 | — | 0190-sliders.js |
| withSliders | 14515 | 4 | — | 0190-sliders.js |
| sliderOf | 14522 | 9 | — | 0190-sliders.js |
| sliderSet | 14531 | 5 | — | 0190-sliders.js |
| sliderValues | 14536 | 5 | — | 0190-sliders.js |
| sliderShown | 14541 | 1 | — | 0190-sliders.js |
| sliderBox | 14544 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14672 | 22 | — | 0190-sliders.js |
| sliderGif | 14696 | 39 | — | 0190-sliders.js |
| frameWithBand | 14736 | 12 | — | 0190-sliders.js |
| closedCurve | 14750 | 6 | — | 0190-sliders.js |
| selfCrossings | 14762 | 35 | — | 0190-sliders.js |
| crossesItself | 14797 | 40 | — | 0190-sliders.js |
| polarCover | 14846 | 42 | — | 0190-sliders.js |
| overlapShare | 14888 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14928 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14959 | 1 | — | 0190-sliders.js |
| curveValue | 14960 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14981 | 23 | — | 0190-sliders.js |
| computeCurves | 15004 | 12 | — | 0190-sliders.js |
| curvesBox | 15017 | 8 | — | 0190-sliders.js |
| drawCurves | 15025 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15045 | 10 | — | 0190-sliders.js |
| openPlot | 15055 | 213 | — | 0190-sliders.js |
| openPlotWith | 15276 | 30 | — | 0190-sliders.js |
| askEngine | 15311 | 4 | — | 0190-sliders.js |
| askNumber | 15320 | 4 | — | 0190-sliders.js |
| askText | 15326 | 1 | — | 0190-sliders.js |
| withoutC | 15330 | 8 | — | 0190-sliders.js |
| applyPending | 15339 | 45 | — | 0190-sliders.js |
| compute | 15384 | 98 | — | 0190-sliders.js |
| autoView | 15482 | 50 | — | 0190-sliders.js |
| ctlRoom | 15533 | 4 | — | 0190-sliders.js |
| withoutRoom | 15538 | 5 | — | 0190-sliders.js |
| gifRoom | 15544 | 5 | — | 0190-sliders.js |
| niceStep | 15549 | 6 | — | 0190-sliders.js |
| fmt | 15556 | 7 | — | 0190-sliders.js |
| gridValues | 15565 | 8 | — | 0190-sliders.js |
| viewOk | 15574 | 4 | — | 0190-sliders.js |
| draw | 15578 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15689 | 27 | — | 0190-sliders.js |
| shortValue | 15718 | 10 | — | 0190-sliders.js |
| zoom | 15728 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15759 | 134 | — | 0190-sliders.js |
| showPoint | 15893 | 22 | — | 0190-sliders.js |
| setItems | 15916 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15948 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15996 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15997 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16002 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16021 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16025 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16026 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16041 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16070 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16084 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16109 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16172 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16177 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16178 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16180 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16184 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16196 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16210 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16216 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16225 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16251 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16269 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16293 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16305 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16314 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16317 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16319 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16327 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16347 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16370 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16378 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16380 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16394 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16420 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16422 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16428 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16450 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16452 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16472 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16495 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16501 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16509 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16531 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16562 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16568 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16578 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16610 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16630 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16632 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16642 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16660 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16668 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16677 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16707 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16719 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16732 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16734 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16739 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16745 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16746 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16748 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16749 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16756 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16766 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16774 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16826 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16847 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16852 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16860 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16875 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16907 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16976 | 65 | — | 0230-area.js |
| syncAreaBox | 17042 | 8 | — | 0230-area.js |
| setAreaOpen | 17052 | 11 | — | 0230-area.js |
| revToggled | 17065 | 11 | — | 0230-area.js |
| revFailed | 17084 | 6 | — | 0230-area.js |
| revLit | 17090 | 1 | — | 0230-area.js |
| revTo3d | 17091 | 25 | — | 0230-area.js |
| revHint | 17118 | 13 | — | 0230-area.js |
| revReady | 17133 | 7 | — | 0230-area.js |
| buildShapes | 17144 | 27 | — | 0230-area.js |
| buildShapes2d | 17171 | 1 | — | 0230-area.js |
| drawShape2d | 17174 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17186 | 23 | — | 0230-area.js |
| areaG | 17209 | 1 | — | 0230-area.js |
| areaTyped | 17213 | 1 | — | 0230-area.js |
| areaPairChanged | 17214 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17286 | 16 | — | 0230-area.js |
| findCrossings | 17306 | 52 | — | 0230-area.js |
| crossingsOver | 17361 | 12 | — | 0230-area.js |
| short | 17374 | 1 | — | 0230-area.js |
| splitRoots | 17376 | 8 | — | 0230-area.js |
| computeArea | 17387 | 12 | — | 0230-area.js |
| areaNotDrawn | 17400 | 10 | — | 0230-area.js |
| areaKey | 17411 | 4 | — | 0230-area.js |
| showAreaMode | 17415 | 7 | — | 0230-area.js |
| setAreaMode | 17422 | 11 | — | 0230-area.js |
| revealArea | 17434 | 9 | — | 0230-area.js |
| computeAreaOnly | 17444 | 95 | — | 0230-area.js |
| seriesY | 17541 | 11 | — | 0230-area.js |
| drawArea | 17552 | 88 | — | 0230-area.js |
| fmtK | 17641 | 5 | — | 0230-area.js |
| revState | 17647 | 4 | — | 0230-area.js |
| revUndoable | 17651 | 12 | — | 0230-area.js |
| revRestore | 17663 | 7 | — | 0230-area.js |
| revOpen | 17671 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17690 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17691 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17693 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17698 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17710 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17713 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17726 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17741 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17790 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17797 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17804 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17815 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17838 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17859 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17873 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17883 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17887 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17942 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17944 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18090 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18117 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18208 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18354 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18386 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18399 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18415 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18416 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18418 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18430 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18443 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18450 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18454 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18465 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18671 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18688 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18854 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18872 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18875 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18899 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18919 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18926 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18951 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18964 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19030 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19143 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19178 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19191 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19221 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19243 | 1 | — | 0260-volume.js |
| shapeTo3d | 19245 | 7 | — | 0260-volume.js |
| buildVolume3d | 19252 | 146 | — | 0260-volume.js |
| volumeAuto | 19400 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19412 | 7 | — | 0260-volume.js |
| drawSphere | 19421 | 26 | — | 0260-volume.js |
| clearVolume | 19448 | 8 | — | 0260-volume.js |
| setVolumeShade | 19458 | 15 | — | 0260-volume.js |
| solidNow | 19481 | 7 | — | 0260-volume.js |
| showSolidValues | 19488 | 17 | — | 0260-volume.js |
| solidRefresh | 19506 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19511 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19518 | 30 | — | 0260-volume.js |
| volumeSetup | 19549 | 10 | — | 0260-volume.js |
| realRegion | 19569 | 10 | — | 0260-volume.js |
| findRealRegion | 19579 | 58 | — | 0260-volume.js |
| signChanges | 19638 | 9 | — | 0260-volume.js |
| polar | 19647 | 1 | — | 0260-volume.js |
| regionExpr | 19650 | 6 | — | 0260-volume.js |
| regionNumeric | 19658 | 10 | — | 0260-volume.js |
| regionDigits | 19669 | 1 | — | 0260-volume.js |
| regionExact | 19675 | 1 | — | 0260-volume.js |
| regionIntegral | 19678 | 8 | — | 0260-volume.js |
| aboutValue | 19687 | 1 | — | 0260-volume.js |
| computeVolume | 19690 | 32 | — | 0260-volume.js |
| encOffer | 19725 | 9 | — | 0260-volume.js |
| computeSurface | 19736 | 71 | — | 0260-volume.js |
| encD | 19830 | 1 | — | 0260-volume.js |
| encGrid | 19832 | 5 | — | 0260-volume.js |
| encParts | 19838 | 22 | — | 0260-volume.js |
| encEdge | 19862 | 14 | — | 0260-volume.js |
| nearSimples | 19877 | 12 | — | 0260-volume.js |
| nearSimple | 19889 | 1 | — | 0260-volume.js |
| shiftSq | 19891 | 1 | — | 0260-volume.js |
| encValues | 19893 | 1 | — | 0260-volume.js |
| encRound | 19895 | 39 | — | 0260-volume.js |
| encRect | 19936 | 33 | — | 0260-volume.js |
| encSum | 19971 | 28 | — | 0260-volume.js |
| encNumeric | 20001 | 6 | — | 0260-volume.js |
| encText | 20008 | 12 | — | 0260-volume.js |
| encExpr | 20022 | 13 | — | 0260-volume.js |
| encIntegral | 20037 | 20 | — | 0260-volume.js |
| encRegion | 20060 | 34 | — | 0260-volume.js |
| computeEnclosed | 20095 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20185 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20186 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20199 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20211 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20232 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20234 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20334 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20407 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20424 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20424 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20426 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20434 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20449 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20457 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20463 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20498 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20508 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20520 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20604 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20610 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20619 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20698 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20700 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20709 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20734 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20765 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20831 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20851 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20864 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20875 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20876 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20882 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20940 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20941 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20941 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20942 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20943 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20944 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20945 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20982 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20996 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20997 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21003 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21027 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21036 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21071 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21078 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21081 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21088 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21106 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21113 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21141 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21147 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21148 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21338 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21351 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21401 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21409 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21425 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21459 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21477 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21478 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21485 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21491 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21503 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21508 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21523 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21542 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21563 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21613 | 10 | — | 0290-3d-plot-1.js |
| labText | 21624 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21627 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21628 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21639 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21654 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21659 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21678 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21693 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21722 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21724 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21726 | 1 | — | 0290-3d-plot-1.js |
| digits | 21728 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21738 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21742 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21749 | 29 | — | 0290-3d-plot-1.js |
| digText | 21779 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21788 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21790 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21792 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21796 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21808 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21888 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21897 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21913 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21920 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22093 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22120 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22149 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22170 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22182 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22195 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22208 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22266 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22269 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22298 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22376 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22407 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22448 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22493 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22500 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22506 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22515 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22520 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22526 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22527 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22528 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22532 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22533 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22534 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22542 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22594 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22618 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22675 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22705 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22738 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22762 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22769 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22828 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22835 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23046 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23065 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23108 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23111 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23112 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23114 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23118 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23124 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23239 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23288 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23308 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23443 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23456 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23513 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23634 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23799 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23842 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24043 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24064 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24066 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24077 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24096 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24127 | 1 | — | 0310-3d-plot-3.js |
| pp | 24129 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24132 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24139 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24149 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24156 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24194 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24234 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24242 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24249 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24279 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24281 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24288 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24305 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24319 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24394 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24509 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24579 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24608 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24661 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24686 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24745 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24757 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25009 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25013 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25800 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25813 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25834 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25865 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26085 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26086 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26088 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26097 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26098 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26102 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26110 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26111 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26117 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26128 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26129 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26142 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26175 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26189 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26209 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26232 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26256 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26276 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26293 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26298 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26304 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26318 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26319 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26344 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26370 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26384 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26408 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26421 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26448 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26992 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26998 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27002 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27003 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27004 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27010 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27029 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27087 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27091 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27097 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27105 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27118 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27323 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27380 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27383 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27386 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27387 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27388 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27414 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27421 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27433 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27442 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27462 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27485 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27491 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27495 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27514 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27552 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27596 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27630 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27632 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27633 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27639 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27641 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27653 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27666 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27678 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27689 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27708 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27721 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27743 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27750 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27762 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27767 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27812 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27840 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27855 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27903 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28151 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28176 | 14 | — | 0380-user-definitions.js |
| noteNames | 28191 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28210 | 8 | — | 0380-user-definitions.js |
| noArgument | 28219 | 1 | — | 0380-user-definitions.js |
| savedForm | 28221 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28226 | 30 | — | 0380-user-definitions.js |
| renameDef | 28260 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28271 | 5 | — | 0380-user-definitions.js |
| defsNow | 28321 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28327 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28343 | 1 | — | 0380-user-definitions.js |
| openDefs | 28344 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28499 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28507 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28526 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28561 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28572 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28573 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28585 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28592 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28601 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28605 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28653 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28665 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28686 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28698 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28711 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28724 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28725 | 31 | — | 0400-history-search-selection.js |
| selKey | 28761 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28762 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28786 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28811 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28819 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28848 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28855 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28869 | 15 | — | 0400-history-search-selection.js |
| putSum | 28885 | 35 | — | 0400-history-search-selection.js |
| selMore | 28920 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 28958 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28963 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28975 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28976 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28992 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29001 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29038 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29052 | 7 | — | 0410-memory-keys.js |
| showMemory | 29059 | 12 | — | 0410-memory-keys.js |
| memOp | 29077 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29097 | 1 | — | 0410-memory-keys.js |
| memRecall | 29106 | 3 | — | 0410-memory-keys.js |
| memAdd | 29111 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29183 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29201 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29216 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29233 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29238 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29255 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29265 | 5 | — | 0420-what-is-new.js |
| CARDS | 29272 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29281 | 5 | — | 0420-what-is-new.js |
| closeNews | 29288 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29289 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29333 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29356 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29357 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29360 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29371 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29373 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29401 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29407 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29415 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29420 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29429 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29479 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29481 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29497 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29507 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29517 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29525 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29527 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29548 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29570 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29588 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29597 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29614 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29617 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29623 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29632 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29642 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29653 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29678 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29682 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29689 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29710 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29711 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29725 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29731 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29737 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29752 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29856 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29863 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29891 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29897 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29906 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29913 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29920 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29926 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29931 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29936 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29937 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29938 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29947 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29952 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29963 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29970 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29994 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29997 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30011 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30012 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30021 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30052 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30062 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30067 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30070 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30073 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30077 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30088 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30107 | 223 | — | 0440-everyday-calculations.js |
| showTable | 30332 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30349 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30351 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30359 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30363 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30370 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30379 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30386 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30393 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30416 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30417 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30421 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30433 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30447 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30509 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30542 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30629 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30646 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30651 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30657 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30695 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30697 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30699 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30702 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30709 | 1 | — | 0440-everyday-calculations.js |
| grown | 30712 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30714 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30794 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30796 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30836 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30843 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30845 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30846 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30848 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30848 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30850 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30852 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30855 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30859 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30859 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30861 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30862 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30863 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30865 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30867 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30880 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30884 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30885 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30889 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30948 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 30960 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30970 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31068 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31142 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31193 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31270 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31314 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31324 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31386 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31393 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31395 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31415 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31416 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31417 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31419 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31422 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31423 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31469 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31484 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31488 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31494 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31500 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31547 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31563 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31565 | 5 | — | 0460-statistics-1.js |
| statNum | 31571 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31586 | 5 | — | 0460-statistics-1.js |
| statVal | 31595 | 4 | — | 0460-statistics-1.js |
| statPlain | 31607 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31618 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31630 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31642 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31655 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31662 | 4 | — | 0460-statistics-1.js |
| statMedian | 31672 | 1 | — | 0460-statistics-1.js |
| statSum | 31676 | 5 | — | 0460-statistics-1.js |
| statDevs | 31683 | 4 | — | 0460-statistics-1.js |
| statOne | 31688 | 17 | — | 0460-statistics-1.js |
| allSame | 31708 | 1 | — | 0460-statistics-1.js |
| statLine | 31711 | 17 | — | 0460-statistics-1.js |
| statR2 | 31731 | 9 | — | 0460-statistics-1.js |
| statModels | 31741 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31866 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31880 | 1 | — | 0460-statistics-1.js |
| notePut | 31881 | 1 | — | 0460-statistics-1.js |
| noteSum | 31882 | 1 | — | 0460-statistics-1.js |
| cellPut | 31885 | 1 | — | 0460-statistics-1.js |
| cellSum | 31886 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31887 | 21 | — | 0460-statistics-1.js |
| slipKey | 31936 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31938 | 155 | — | 0460-statistics-1.js |
| importDecode | 32110 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32128 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32149 | 7 | — | 0460-statistics-1.js |
| importParse | 32157 | 33 | — | 0460-statistics-1.js |
| importFailText | 32190 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32204 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32219 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32295 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32319 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32325 | 2 | — | 0460-statistics-1.js |
| noteWord | 32329 | 1 | — | 0460-statistics-1.js |
| noteUses | 32331 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32345 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33058 | 9 | — | 0470-statistics-2.js |
| DISTS | 33068 | 7 | — | 0470-statistics-2.js |
| distCheck | 33077 | 7 | — | 0470-statistics-2.js |
| distPdf | 33085 | 14 | — | 0470-statistics-2.js |
| distMoments | 33120 | 7 | — | 0470-statistics-2.js |
| distRange | 33127 | 8 | — | 0470-statistics-2.js |
| distExpr | 33141 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33156 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33176 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33219 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33247 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33263 | 8 | — | 0470-statistics-2.js |
| tickNum | 33271 | 1 | — | 0470-statistics-2.js |
| binStep | 33275 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33286 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33288 | 1 | — | 0470-statistics-2.js |
| statsNow | 33294 | 1 | — | 0470-statistics-2.js |
| statsWith | 33301 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33313 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33336 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33350 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34106 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34112 | 5 | — | 0470-statistics-2.js |
| unitKind | 34130 | 1 | — | 0470-statistics-2.js |
| convUnits | 34133 | 1 | — | 0470-statistics-2.js |
| unitShort | 34135 | 1 | — | 0470-statistics-2.js |
| unitName | 34137 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34139 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34140 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34142 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34144 | 4 | — | 0470-statistics-2.js |
| plainText | 34154 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34156 | 6 | — | 0470-statistics-2.js |
| currencySign | 34163 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34170 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34176 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34178 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34181 | 1 | — | 0470-statistics-2.js |
| unitParts | 34183 | 13 | — | 0470-statistics-2.js |
| unitWords | 34197 | 1 | — | 0470-statistics-2.js |
| unitFind | 34199 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34221 | 33 | — | 0470-statistics-2.js |
| openConverter | 34256 | 5 | — | 0470-statistics-2.js |
| convertPane | 34268 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34275 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34739 | 7 | — | 0480-tools-1.js |
| toolTexts | 34751 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34764 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34773 | 4 | — | 0480-tools-1.js |
| toolMoment | 34782 | 1 | — | 0480-tools-1.js |
| toolCopy | 34783 | 1 | — | 0480-tools-1.js |
| toolKeep | 34784 | 1 | — | 0480-tools-1.js |
| toolMemo | 34786 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34787 | 1 | — | 0480-tools-1.js |
| itApi | 34788 | 8 | — | 0480-tools-1.js |
| loadCAD | 34797 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34803 | 4 | — | 0480-tools-1.js |
| cadApi | 34807 | 12 | — | 0480-tools-1.js |
| openCAD | 34819 | 4 | — | 0480-tools-1.js |
| pickCad | 34825 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34850 | 8 | — | 0480-tools-1.js |
| cadArrived | 34858 | 26 | — | 0480-tools-1.js |
| loadAR | 34885 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34888 | 4 | — | 0480-tools-1.js |
| arApi | 34894 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34901 | 3 | — | 0480-tools-1.js |
| loadTech | 34907 | 4 | — | 0480-tools-1.js |
| jsonOf | 34911 | 1 | — | 0480-tools-1.js |
| techApi | 34912 | 23 | — | 0480-tools-1.js |
| openTech | 34935 | 3 | — | 0480-tools-1.js |
| openToolLine | 34939 | 1 | — | 0480-tools-1.js |
| itKindOf | 34944 | 17 | — | 0480-tools-1.js |
| itWork | 34961 | 4 | — | 0480-tools-1.js |
| itPreview | 34966 | 8 | — | 0480-tools-1.js |
| itCommit | 34975 | 13 | — | 0480-tools-1.js |
| updateItBand | 34991 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35007 | 3 | — | 0480-tools-1.js |
| useTool | 35010 | 12 | — | 0480-tools-1.js |
| toolRow | 35022 | 5 | — | 0480-tools-1.js |
| openTools | 35028 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35096 | 2 | — | 0480-tools-1.js |
| PV | 35099 | 23 | — | 0480-tools-1.js |
| PHYS | 35124 | 146 | — | 0480-tools-1.js |
| typedSig | 35272 | 8 | — | 0480-tools-1.js |
| sigRound | 35284 | 17 | — | 0480-tools-1.js |
| unitShow | 35302 | 1 | — | 0480-tools-1.js |
| supNum | 35303 | 1 | — | 0480-tools-1.js |
| unitDim | 35306 | 8 | — | 0480-tools-1.js |
| closedExpr | 35317 | 1 | — | 0480-tools-1.js |
| physValue | 35318 | 16 | — | 0480-tools-1.js |
| physParse | 35335 | 6 | — | 0480-tools-1.js |
| physAsk | 35354 | 1 | — | 0480-tools-1.js |
| physGate | 35356 | 25 | — | 0480-tools-1.js |
| physSolve | 35381 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35433 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35630 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35631 | 1 | — | 0480-tools-1.js |
| prRng | 35634 | 5 | — | 0480-tools-1.js |
| prGcd | 35639 | 1 | — | 0480-tools-1.js |
| prQ | 35640 | 1 | — | 0480-tools-1.js |
| prQtext | 35641 | 1 | — | 0480-tools-1.js |
| prPoly | 35644 | 9 | — | 0480-tools-1.js |
| prMake | 35654 | 75 | — | 0480-tools-1.js |
| prSteps | 35730 | 1 | — | 0480-tools-1.js |
| prAsk | 35731 | 6 | — | 0480-tools-1.js |
| prAnswer | 35738 | 8 | — | 0480-tools-1.js |
| prParts | 35747 | 7 | — | 0480-tools-1.js |
| prJudge | 35755 | 23 | — | 0480-tools-1.js |
| prHint | 35779 | 11 | — | 0480-tools-1.js |
| prRedo | 35790 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35791 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35792 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35796 | 2 | — | 0480-tools-1.js |
| prIsIT | 35798 | 1 | — | 0480-tools-1.js |
| prSub | 35799 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35800 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35801 | 76 | — | 0480-tools-1.js |
| prAskIT | 35877 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35903 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35915 | 18 | — | 0480-tools-1.js |
| prHintIT | 35934 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35962 | 32 | — | 0480-tools-1.js |
| itGoName | 36110 | 6 | — | 0490-tools-2.js |
| itGo | 36116 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36121 | 23 | — | 0490-tools-2.js |
| openITIndex | 36144 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36158 | 13 | — | 0490-tools-2.js |
| prPrint | 36171 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36181 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36291 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36375 | 1 | — | 0490-tools-2.js |
| cardOf | 36384 | 1 | — | 0490-tools-2.js |
| levelName | 36385 | 1 | — | 0490-tools-2.js |
| openLearn | 36386 | 31 | — | 0490-tools-2.js |
| cardGraph | 36418 | 37 | — | 0490-tools-2.js |
| cardExample | 36459 | 18 | — | 0490-tools-2.js |
| cardSection | 36477 | 1 | — | 0490-tools-2.js |
| symLearned | 36494 | 1 | — | 0490-tools-2.js |
| symDictInto | 36495 | 25 | — | 0490-tools-2.js |
| symExample | 36524 | 7 | — | 0490-tools-2.js |
| symSlider | 36532 | 28 | — | 0490-tools-2.js |
| openSymCard | 36561 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36588 | 33 | — | 0490-tools-2.js |
| openCard | 36622 | 35 | — | 0490-tools-2.js |
| autoArgs | 36658 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36659 | 27 | — | 0490-tools-2.js |
| keyWhere | 36690 | 8 | — | 0490-tools-2.js |
| howShown | 36698 | 1 | — | 0490-tools-2.js |
| howGo | 36699 | 1 | — | 0490-tools-2.js |
| howRow | 36700 | 9 | — | 0490-tools-2.js |
| cardForLine | 36710 | 24 | — | 0490-tools-2.js |
| cardKeys | 36735 | 1 | — | 0490-tools-2.js |
| cardHow | 36740 | 7 | — | 0490-tools-2.js |
| lsE | 36748 | 1 | — | 0490-tools-2.js |
| lsS | 36749 | 1 | — | 0490-tools-2.js |
| ownText | 36751 | 1 | — | 0490-tools-2.js |
| lessonFill | 36762 | 10 | — | 0490-tools-2.js |
| prHow | 36774 | 1 | — | 0490-tools-2.js |
| unitSheet | 36777 | 10 | — | 0490-tools-2.js |
| newestLine | 36790 | 1 | — | 0490-tools-2.js |
| openToolId | 36791 | 1 | — | 0490-tools-2.js |
| open3dTry | 36793 | 7 | — | 0490-tools-2.js |
| needLine | 36800 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36801 | 36 | — | 0490-tools-2.js |
| openAppCard | 36837 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36856 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36861 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36869 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36881 | 8 | — | 0500-lists.js |
| openLists | 36889 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36913 | 2 | — | 0510-result-actions.js |
| copyActs | 36915 | 1 | — | 0510-result-actions.js |
| valueSheet | 36916 | 6 | — | 0510-result-actions.js |
| resultSheet | 36930 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36943 | 7 | — | 0510-result-actions.js |
| keepResult | 36958 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36968 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37148 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37356 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37398 | 1 | — | 0520-settings.js |
| updateChips | 37399 | 12 | — | 0520-settings.js |
| fitBar | 37419 | 6 | — | 0520-settings.js |
| fitEntry | 37444 | 33 | — | 0520-settings.js |
| fieldInSight | 37479 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37489 | 10 | — | 0520-settings.js |
| precisionOther | 37500 | 6 | — | 0520-settings.js |
| cycle | 37506 | 7 | — | 0520-settings.js |
| quickNow | 37517 | 1 | — | 0520-settings.js |
| quickSheet | 37518 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37540 | 6 | — | 0520-settings.js |
| saveSettings | 37551 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37569 | 5 | — | 0530-about.js |
| shareApp | 37575 | 6 | — | 0530-about.js |
| sendFeedback | 37583 | 9 | — | 0530-about.js |
| openAbout | 37592 | 53 | — | 0530-about.js |
| loadLicenses | 37646 | 10 | — | 0530-about.js |
| openLicenses | 37656 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37685 | 1 | — | 0540-pro.js |
| proPrompt | 37691 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37728 | 5 | — | 0540-pro.js |
| openTerms | 37736 | 1 | — | 0540-pro.js |
| cautionLine | 37742 | 4 | — | 0540-pro.js |
| joinSentences | 37747 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37752 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37764 | 1 | — | 0540-pro.js |
| PRO_LINE | 37766 | 24 | — | 0540-pro.js |
| PRO_INFO | 37791 | 32 | — | 0540-pro.js |
| proFeatures | 37827 | 7 | — | 0540-pro.js |
| proIco | 37857 | 6 | — | 0540-pro.js |
| freeFeatures | 37864 | 6 | — | 0540-pro.js |
| openPro | 37870 | 7 | — | 0540-pro.js |
| proStrip | 37881 | 18 | — | 0540-pro.js |
| fillPro | 37899 | 78 | — | 0540-pro.js |
| buyPro | 37977 | 4 | — | 0540-pro.js |
| restorePro | 37981 | 5 | — | 0540-pro.js |
| proChanged | 37987 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38003 | 30 | — | 0550-export.js |
| plainNumber | 38038 | 4 | — | 0550-export.js |
| clearHistImport | 38050 | 4 | histImport | 0550-export.js |
| importHistory | 38054 | 6 | histImport | 0550-export.js |
| csvContext | 38075 | 6 | — | 0550-export.js |
| readContext | 38081 | 13 | — | 0550-export.js |
| mapSnapshot | 38094 | 1 | — | 0550-export.js |
| fitFormOk | 38099 | 1 | — | 0550-export.js |
| histArith | 38100 | 1 | — | 0550-export.js |
| histValueOk | 38101 | 1 | — | 0550-export.js |
| saysExact | 38104 | 1 | — | 0550-export.js |
| keptValueOk | 38105 | 1 | — | 0550-export.js |
| histDec | 38113 | 1 | — | 0550-export.js |
| histStale | 38124 | 1 | — | 0550-export.js |
| histOwn | 38126 | 1 | — | 0550-export.js |
| histKindCell | 38127 | 1 | — | 0550-export.js |
| histValueCell | 38135 | 1 | — | 0550-export.js |
| histSolFits | 38138 | 9 | — | 0550-export.js |
| histValueFits | 38150 | 21 | — | 0550-export.js |
| histToolFromFile | 38175 | 15 | — | 0550-export.js |
| exprForm | 38194 | 1 | — | 0550-export.js |
| histKeyExpr | 38195 | 1 | — | 0550-export.js |
| histFromComma | 38197 | 7 | — | 0550-export.js |
| histFromFile | 38208 | 6 | — | 0550-export.js |
| histExprFromFile | 38217 | 4 | — | 0550-export.js |
| histMinute | 38223 | 1 | — | 0550-export.js |
| histFileSame | 38236 | 23 | — | 0550-export.js |
| histAnswerKey | 38262 | 6 | — | 0550-export.js |
| histSameLine | 38271 | 2 | — | 0550-export.js |
| renumberRead | 38277 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38292 | 6 | — | 0550-export.js |
| parseHistoryFile | 38299 | 100 | — | 0550-export.js |
| histCsvKey | 38424 | 1 | — | 0550-export.js |
| readHistoryFile | 38433 | 85 | histPinned | 0550-export.js |
| historyFileText | 38522 | 1 | — | 0550-export.js |
| exportHistory | 38525 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38549 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38554 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38562 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38572 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38578 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38587 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38605 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38635 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38658 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38670 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38681 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38722 | 7 | — | 0570-back-pause.js |
| resetKeys | 38733 | 5 | — | 0570-back-pause.js |
| resetSheet | 38738 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38763 | 12 | — | 0570-back-pause.js |
| undoReady | 38777 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38781 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38783 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38786 | 7 | — | 0570-back-pause.js |
| resetAll | 38793 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38823 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38832 | 23 | — | 0570-back-pause.js |
| defsOf | 38855 | 1 | — | 0570-back-pause.js |
| namesGone | 38857 | 10 | — | 0570-back-pause.js |
| putBackLater | 38870 | 7 | — | 0570-back-pause.js |
| lostSheet | 38879 | 10 | — | 0570-back-pause.js |
| resetUndo | 38889 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38950 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38959 | 4 | — | 0570-back-pause.js |
| plainObj | 38963 | 1 | — | 0570-back-pause.js |
| keptInner | 38965 | 1 | — | 0570-back-pause.js |
| nameOk | 38967 | 1 | — | 0570-back-pause.js |
| textOk | 38968 | 1 | — | 0570-back-pause.js |
| defVarOk | 38969 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38970 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38973 | 2 | — | 0570-back-pause.js |
| backupValue | 38976 | 57 | — | 0570-back-pause.js |
| backupCheck | 39036 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39085 | 4 | — | 0570-back-pause.js |
| utf8Size | 39110 | 10 | — | 0570-back-pause.js |
| megabytes | 39120 | 1 | — | 0570-back-pause.js |
| groupedInt | 39121 | 1 | — | 0570-back-pause.js |
| backupOver | 39123 | 35 | — | 0570-back-pause.js |
| backupData | 39159 | 24 | — | 0570-back-pause.js |
| backupExport | 39183 | 31 | — | 0570-back-pause.js |
| backupSaved | 39215 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39229 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39247 | 13 | — | 0570-back-pause.js |
| backupArrived | 39261 | 7 | — | 0570-back-pause.js |
| backupSheet | 39269 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39299 | 1 | — | 0570-back-pause.js |
| defineEach | 39301 | 13 | — | 0570-back-pause.js |
| backupApply | 39314 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39365 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39366 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39399 | 3 | — | 0580-boot.js |
| activeSkin | 39402 | 1 | — | 0580-boot.js |
| skinFace | 39404 | 6 | — | 0580-boot.js |
| openSettingAt | 39411 | 8 | — | 0580-boot.js |
| openThemes | 39420 | 5 | — | 0580-boot.js |
| closeSkinTip | 39430 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39431 | 21 | skinTip | 0580-boot.js |
| tellBars | 39455 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39465 | 7 | — | 0580-boot.js |
| addKeyHint | 39473 | 4 | — | 0580-boot.js |
| syncKeyHints | 39477 | 6 | — | 0580-boot.js |
| fitKeyHints | 39485 | 13 | — | 0580-boot.js |
| applyTheme | 39499 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39530 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39555 | 18 | — | 0580-boot.js |
| chooseLanguage | 39576 | 5 | — | 0580-boot.js |
| langAutoLabel | 39582 | 5 | — | 0580-boot.js |
| langAutoNote | 39587 | 1 | — | 0580-boot.js |
| setLanguage | 39588 | 27 | — | 0580-boot.js |
| laterScript | 39644 | 23 | — | 0580-boot.js |
| holdTaps | 39669 | 18 | — | 0580-boot.js |
| readKatex | 39688 | 19 | — | 0580-boot.js |
| wordsMoved | 39711 | 7 | — | 0580-boot.js |
| afterStart | 39718 | 1 | — | 0580-boot.js |
| boot | 39719 | 37 | — | 0580-boot.js |
| startEngine | 39758 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39760 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39807 | 7 | — | 0580-boot.js |
