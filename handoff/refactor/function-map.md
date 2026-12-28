# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,676、ページの関数の一番上の関数 1,819、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25029 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33210 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32228 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26449 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5967 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34133 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24773 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27904 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30031 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15099 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37002 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18481 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27119 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23858 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9953 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21164 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35284 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22851 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21936 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18704 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12477 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23650 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31821 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28333 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19268 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34979 | 146 | tools | 0480-tools-1.js |
| revShells | 17960 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18224 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5263 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15803 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12647 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1939 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2934 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1760 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11695 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1946 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2439 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28514 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9061 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2901 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28627 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32100 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1943 | 61 | 2 | keepLine, releaseKept |
| histSel | 1920 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1948 | 8 | 2 | liveCell, liveCellOff |
| page | 2230 | 8 | 2 | setPage, settingsChanged |
| sugData | 13839 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1922 | 5 | 2 | memAdd, memOp |
| backupTip | 39202 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1920 | 4 | 2 | closeNews, showNews |
| fromBand | 1949 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5889 | 4 | 2 | commit, commitWork |
| stopping | 5889 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39267 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1920 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1948 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2019 | 2 | 2 | autoFold, foldKeys |
| refitT | 909 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 995 | 1 | 2 | openSettings, saveSettings |
| livePending | 1947 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3722 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5889 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13160 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13839 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37896 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38510 | 1 | 2 | fileSaved, saveText |
| S | 958 | 81 | 1 | openSettings |
| NF | 1027 | 46 | 1 | applyNumFmt |
| commaMode | 1027 | 30 | 1 | applyNumFmt |
| engineReady | 3722 | 13 | 1 | tryEngine |
| ansNos | 1778 | 10 | 1 | setAnsNos |
| PRO | 1318 | 6 | 1 | proChanged |
| dualKeys | 2439 | 6 | 1 | applyDualKeys |
| keysFolded | 2483 | 6 | 1 | foldKeys |
| rpnKeys | 2394 | 5 | 1 | buildKeypad |
| histTouching | 1962 | 4 | 1 | histTouchEnd |
| digitsSeen | 29447 | 4 | 1 | digitsMark |
| histReveal | 1952 | 3 | 1 | revealHistLine |
| pinch | 2079 | 3 | 1 | bindPinch |
| engineName | 37408 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1947 | 2 | 1 | showPreview |
| progEl | 2611 | 2 | 1 | progBand |
| rpnEl | 2811 | 2 | 1 | rpnPaint |
| previewTimer | 3722 | 2 | 1 | exprChanged |
| busyTimer | 5889 | 2 | 1 | commitWork |
| flashTimer | 6260 | 2 | 1 | flashRecorded |
| iRad | 16214 | 2 | 1 | computeCurveSolid |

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
| setAnsFromPage | 598 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 887 | 1 | — | 0040-settings.js |
| clampText | 888 | 1 | — | 0040-settings.js |
| textFactor | 889 | 1 | — | 0040-settings.js |
| textScale | 890 | 1 | — | 0040-settings.js |
| histScale | 891 | 1 | — | 0040-settings.js |
| wrapMode | 899 | 1 | — | 0040-settings.js |
| wrapChars | 900 | 1 | — | 0040-settings.js |
| applyWrap | 901 | 5 | — | 0040-settings.js |
| applyTextSize | 910 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 926 | 5 | refitT | 0040-settings.js |
| setTextFactor | 933 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1009 | 4 | — | 0050-number-format.js |
| localeFormat | 1016 | 11 | — | 0050-number-format.js |
| groupLike | 1034 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1049 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1091 | 14 | — | 0050-number-format.js |
| isDigit | 1105 | 1 | — | 0050-number-format.js |
| dotInComma | 1107 | 1 | — | 0050-number-format.js |
| ungroupDots | 1113 | 5 | — | 0050-number-format.js |
| unApart | 1121 | 1 | — | 0050-number-format.js |
| toInternal | 1122 | 12 | — | 0050-number-format.js |
| basedPoint | 1135 | 1 | — | 0050-number-format.js |
| toDisplay | 1140 | 1 | — | 0050-number-format.js |
| answerDisplay | 1142 | 1 | — | 0050-number-format.js |
| withSigns | 1143 | 7 | — | 0050-number-format.js |
| displayed | 1150 | 8 | — | 0050-number-format.js |
| mathSource | 1175 | 13 | — | 0050-number-format.js |
| commaMath | 1189 | 17 | — | 0050-number-format.js |
| decSign | 1207 | 1 | — | 0050-number-format.js |
| digitSpaces | 1219 | 27 | — | 0050-number-format.js |
| groupedRun | 1249 | 11 | — | 0050-number-format.js |
| barsProblem | 1263 | 5 | — | 0050-number-format.js |
| formatProblem | 1269 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1319 | 8 | — | 0060-pro.js |
| proOffered | 1327 | 1 | — | 0060-pro.js |
| hasPro | 1328 | 1 | — | 0060-pro.js |
| proGate | 1399 | 6 | — | 0060-pro.js |
| maxPrecision | 1405 | 1 | — | 0060-pro.js |
| try3dLeft | 1415 | 4 | — | 0060-pro.js |
| can3d | 1419 | 1 | — | 0060-pro.js |
| may3d | 1421 | 1 | — | 0060-pro.js |
| open3dOk | 1423 | 6 | — | 0060-pro.js |
| startTry3d | 1429 | 6 | — | 0060-pro.js |
| endTry3d | 1436 | 7 | — | 0060-pro.js |
| showTry3d | 1443 | 1 | — | 0060-pro.js |
| trycadLeft | 1448 | 1 | — | 0060-pro.js |
| trycadMark | 1452 | 1 | — | 0060-pro.js |
| trycadWasOn | 1453 | 1 | — | 0060-pro.js |
| cadOk | 1454 | 12 | — | 0060-pro.js |
| endTrycad | 1466 | 6 | — | 0060-pro.js |
| left3d | 1474 | 6 | — | 0060-pro.js |
| reviewApi | 1504 | 4 | — | 0060-pro.js |
| reviewRec | 1508 | 1 | — | 0060-pro.js |
| installTime | 1516 | 6 | — | 0060-pro.js |
| reviewWhy | 1523 | 22 | — | 0060-pro.js |
| reviewMoment | 1546 | 6 | — | 0060-pro.js |
| askReview | 1552 | 6 | — | 0060-pro.js |
| reviewNote | 1558 | 1 | — | 0060-pro.js |
| noteUse | 1564 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1569 | 9 | — | 0060-pro.js |
| reviewDone | 1579 | 7 | — | 0060-pro.js |
| decimalsOnly | 1593 | 1 | — | 0060-pro.js |
| withFraction | 1595 | 1 | — | 0060-pro.js |
| optsFor | 1596 | 4 | — | 0060-pro.js |
| addNotes | 1603 | 4 | — | 0060-pro.js |
| exactBeside | 1610 | 4 | — | 0060-pro.js |
| plainerForms | 1614 | 19 | — | 0060-pro.js |
| engineOpts | 1633 | 7 | — | 0060-pro.js |
| timeLimit | 1665 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1683 | 14 | — | 0070-history.js |
| histLineCheck | 1725 | 16 | — | 0070-history.js |
| validAnsNo | 1741 | 1 | — | 0070-history.js |
| histNoOf | 1759 | 1 | — | 0070-history.js |
| numberLines | 1762 | 6 | histNo | 0070-history.js |
| ansSkip | 1777 | 1 | — | 0070-history.js |
| setAnsNos | 1786 | 4 | ansNos | 0070-history.js |
| ansOf | 1792 | 13 | — | 0070-history.js |
| ansFollowHistory | 1807 | 9 | — | 0070-history.js |
| ansOfNow | 1817 | 7 | — | 0070-history.js |
| keepAsAns | 1826 | 15 | — | 0070-history.js |
| ansAgain | 1841 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1864 | 6 | — | 0070-history.js |
| ansNowAt | 1871 | 6 | — | 0070-history.js |
| toAsk | 1892 | 1 | — | 0070-history.js |
| askUses | 1893 | 16 | — | 0070-history.js |
| saveHistoryNow | 1910 | 1 | — | 0070-history.js |
| trimHistory | 1913 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1973 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1979 | 1 | — | 0080-elements-1.js |
| histUser | 1980 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1981 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2007 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2022 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2033 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2055 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2061 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2080 | 1 | — | 0080-elements-1.js |
| pinchApply | 2083 | 9 | — | 0080-elements-1.js |
| freezeLong | 2096 | 9 | — | 0080-elements-1.js |
| thawLong | 2105 | 1 | — | 0080-elements-1.js |
| bindPinch | 2106 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2216 | 1 | — | 0080-elements-1.js |
| makeKey | 2255 | 46 | — | 0080-elements-1.js |
| bindPress | 2304 | 25 | — | 0080-elements-1.js |
| openVarPop | 2332 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2344 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2350 | 1 | — | 0080-elements-1.js |
| symPage | 2354 | 23 | — | 0080-elements-1.js |
| symFields | 2378 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2395 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2441 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2464 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2465 | 12 | — | 0080-elements-1.js |
| foldKeys | 2484 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2500 | 35 | — | 0080-elements-1.js |
| setPage | 2535 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2548 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2561 | 9 | — | 0080-elements-1.js |
| progOn | 2581 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2582 | 4 | — | 0080-elements-1.js |
| progType | 2587 | 7 | — | 0080-elements-1.js |
| progInt | 2595 | 5 | — | 0080-elements-1.js |
| progParts | 2600 | 11 | — | 0080-elements-1.js |
| progBand | 2612 | 10 | progEl | 0080-elements-1.js |
| progSave | 2622 | 1 | — | 0080-elements-1.js |
| rpnClean | 2638 | 10 | — | 0080-elements-1.js |
| rpnItem | 2649 | 8 | — | 0080-elements-1.js |
| rpnLine | 2658 | 1 | — | 0080-elements-1.js |
| rpnFill | 2660 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2667 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2674 | 1 | — | 0080-elements-1.js |
| rpnSave | 2676 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2677 | 1 | — | 0080-elements-1.js |
| rpnKey | 2681 | 7 | — | 0080-elements-1.js |
| rpnArg | 2691 | 14 | — | 0080-elements-1.js |
| rpnWork | 2708 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2718 | 1 | — | 0080-elements-1.js |
| rpnTake | 2719 | 16 | — | 0080-elements-1.js |
| rpnOp | 2735 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2760 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2771 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2782 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2788 | 7 | — | 0080-elements-1.js |
| rpnShown | 2799 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2812 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2841 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2844 | 6 | — | 0080-elements-1.js |
| progRefresh | 2851 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2856 | 37 | — | 0080-elements-1.js |
| offerUndo | 2902 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2907 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2925 | 6 | — | 0080-elements-1.js |
| nfOpts | 2935 | 1 | — | 0080-elements-1.js |
| tgt | 2939 | 1 | — | 0080-elements-1.js |
| boxed | 2939 | 1 | — | 0080-elements-1.js |
| targetChanged | 2942 | 1 | — | 0080-elements-1.js |
| boxSelected | 2944 | 1 | — | 0080-elements-1.js |
| stepOver | 2946 | 1 | — | 0080-elements-1.js |
| insert | 2947 | 34 | — | 0080-elements-1.js |
| naturalKey | 2986 | 17 | — | 0080-elements-1.js |
| naturalMove | 3005 | 11 | — | 0080-elements-1.js |
| mlOn | 3024 | 1 | — | 0080-elements-1.js |
| mlSetup | 3035 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3066 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3068 | 1 | — | 0080-elements-1.js |
| mlFromField | 3072 | 22 | — | 0080-elements-1.js |
| mlPlain | 3094 | 5 | — | 0080-elements-1.js |
| mlChanged | 3101 | 9 | — | 0080-elements-1.js |
| mlText | 3110 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3111 | 2 | — | 0080-elements-1.js |
| mlWords | 3114 | 5 | — | 0080-elements-1.js |
| mlInsert | 3120 | 14 | — | 0080-elements-1.js |
| mlAction | 3135 | 8 | — | 0080-elements-1.js |
| action | 3143 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3233 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3352 | 14 | — | 0080-elements-1.js |
| autosize | 3366 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3388 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3395 | 15 | — | 0080-elements-1.js |
| revealX | 3410 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3433 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3468 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3469 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3505 | 1 | — | 0086-key-modes.js |
| kmParen | 3507 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3513 | 5 | — | 0086-key-modes.js |
| kmBuild | 3518 | 12 | — | 0086-key-modes.js |
| firstModes | 3531 | 5 | — | 0086-key-modes.js |
| kmTitle | 3544 | 1 | — | 0086-key-modes.js |
| kmChoose | 3545 | 5 | — | 0086-key-modes.js |
| kmSet | 3550 | 4 | — | 0086-key-modes.js |
| kmSync | 3555 | 23 | — | 0086-key-modes.js |
| kmLeave | 3579 | 1 | — | 0086-key-modes.js |
| focusExpr | 3580 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3594 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3614 | 9 | — | 0090-elements-2.js |
| givenExpr | 3630 | 57 | — | 0090-elements-2.js |
| stopped | 3688 | 1 | — | 0090-elements-2.js |
| partOnly | 3690 | 14 | — | 0090-elements-2.js |
| leftOver | 3705 | 4 | — | 0090-elements-2.js |
| normalizeField | 3712 | 7 | — | 0090-elements-2.js |
| draftNow | 3724 | 1 | — | 0090-elements-2.js |
| noteField | 3729 | 9 | — | 0090-elements-2.js |
| stepField | 3738 | 13 | — | 0090-elements-2.js |
| syncTyping | 3790 | 1 | — | 0090-elements-2.js |
| widthsNow | 3794 | 1 | — | 0090-elements-2.js |
| exprChanged | 3797 | 22 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3821 | 1 | — | 0090-elements-2.js |
| asRead | 3822 | 1 | — | 0090-elements-2.js |
| treeProblem | 3830 | 28 | — | 0090-elements-2.js |
| isOpen | 3859 | 1 | — | 0090-elements-2.js |
| updateMathView | 3863 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3896 | 9 | — | 0090-elements-2.js |
| mathMarks | 3908 | 9 | — | 0090-elements-2.js |
| naturalSource | 3923 | 8 | — | 0090-elements-2.js |
| revealAt | 3931 | 10 | — | 0090-elements-2.js |
| revealIn | 3942 | 5 | — | 0090-elements-2.js |
| inputNotes | 3993 | 72 | — | 0090-elements-2.js |
| withNotes | 4067 | 10 | — | 0090-elements-2.js |
| previewFor | 4079 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4104 | 9 | — | 0090-elements-2.js |
| previewRefs | 4116 | 9 | — | 0090-elements-2.js |
| stopPreview | 4127 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4128 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4167 | 17 | — | 0090-elements-2.js |
| resultOf | 4186 | 1 | — | 0090-elements-2.js |
| shownText | 4187 | 6 | — | 0090-elements-2.js |
| displayResult | 4193 | 7 | — | 0090-elements-2.js |
| typedAgain | 4204 | 5 | — | 0090-elements-2.js |
| copyResultText | 4209 | 5 | — | 0090-elements-2.js |
| latexOf | 4217 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4251 | 20 | — | 0090-elements-2.js |
| ungroupText | 4273 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4279 | 4 | — | 0090-elements-2.js |
| resultText | 4283 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4294 | 40 | — | 0090-elements-2.js |
| supText | 4347 | 1 | — | 0090-elements-2.js |
| topApprox | 4349 | 13 | — | 0090-elements-2.js |
| answerWords | 4365 | 6 | — | 0090-elements-2.js |
| resultLines | 4372 | 7 | — | 0090-elements-2.js |
| hasUnits | 4380 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4388 | 7 | — | 0090-elements-2.js |
| numberNodes | 4398 | 41 | — | 0090-elements-2.js |
| plainInto | 4440 | 14 | — | 0090-elements-2.js |
| groupText | 4460 | 14 | — | 0090-elements-2.js |
| mathWords | 4478 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4542 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4573 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4610 | 7 | — | 0090-elements-2.js |
| showResult | 4618 | 9 | — | 0090-elements-2.js |
| nearFit | 4627 | 12 | — | 0090-elements-2.js |
| showOnly | 4639 | 20 | — | 0090-elements-2.js |
| showReply | 4659 | 1 | — | 0090-elements-2.js |
| fitLines | 4662 | 37 | — | 0090-elements-2.js |
| isMathWord | 4702 | 1 | — | 0090-elements-2.js |
| mathResult | 4705 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4920 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4921 | 6 | — | 0090-elements-2.js |
| argName | 5007 | 8 | — | 0090-elements-2.js |
| argNames | 5015 | 1 | — | 0090-elements-2.js |
| kindText | 5016 | 7 | — | 0090-elements-2.js |
| localMessage | 5025 | 16 | — | 0090-elements-2.js |
| sayable | 5049 | 1 | — | 0090-elements-2.js |
| POLE | 5050 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5051 | 1 | — | 0090-elements-2.js |
| typedCall | 5053 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5057 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5068 | 1 | — | 0100-giac-1.js |
| casKind | 5072 | 4 | — | 0100-giac-1.js |
| lateReply | 5076 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5078 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5091 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5092 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5102 | 7 | — | 0100-giac-1.js |
| casHint | 5110 | 13 | — | 0100-giac-1.js |
| casLoad | 5126 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5130 | 9 | — | 0100-giac-1.js |
| casFailText | 5141 | 1 | — | 0100-giac-1.js |
| casPlain | 5148 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5149 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5154 | 6 | — | 0100-giac-1.js |
| casChecks | 5163 | 1 | — | 0100-giac-1.js |
| casSame | 5164 | 1 | — | 0100-giac-1.js |
| casClose | 5164 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5165 | 1 | — | 0100-giac-1.js |
| casCheck | 5165 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5172 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5202 | 21 | — | 0100-giac-1.js |
| casAngled | 5228 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5234 | 16 | — | 0100-giac-1.js |
| casSigned | 5253 | 9 | — | 0100-giac-1.js |
| casTry | 5263 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5411 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5434 | 65 | — | 0100-giac-1.js |
| whyNone | 5500 | 6 | — | 0100-giac-1.js |
| topArgs | 5507 | 10 | — | 0100-giac-1.js |
| orderNote | 5519 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5522 | 1 | — | 0100-giac-1.js |
| engineForm | 5523 | 1 | — | 0100-giac-1.js |
| exactAgain | 5534 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5545 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5583 | 15 | — | 0100-giac-1.js |
| quantityName | 5598 | 1 | — | 0100-giac-1.js |
| dimText | 5600 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5612 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5622 | 11 | — | 0100-giac-1.js |
| targetOf | 5634 | 19 | — | 0100-giac-1.js |
| dimSum | 5654 | 1 | — | 0100-giac-1.js |
| powersOf | 5655 | 1 | — | 0100-giac-1.js |
| sourceOf | 5657 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5676 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5677 | 1 | — | 0100-giac-1.js |
| otherKind | 5678 | 1 | — | 0100-giac-1.js |
| nearKind | 5681 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5739 | 25 | — | 0100-giac-1.js |
| showPreview | 5772 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5784 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5785 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5786 | 39 | — | 0100-giac-1.js |
| inchHint | 5828 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5842 | 1 | — | 0100-giac-1.js |
| symbolNote | 5845 | 21 | — | 0100-giac-1.js |
| inNote | 5867 | 4 | — | 0100-giac-1.js |
| inchNote | 5871 | 10 | — | 0100-giac-1.js |
| cutMessage | 5882 | 6 | — | 0100-giac-1.js |
| STARTING | 5889 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5904 | 1 | — | 0100-giac-1.js |
| fieldStep | 5905 | 1 | — | 0100-giac-1.js |
| later | 5906 | 1 | — | 0100-giac-1.js |
| waits | 5907 | 1 | — | 0100-giac-1.js |
| commit | 5928 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5947 | 5 | — | 0100-giac-1.js |
| unanswered | 5954 | 7 | — | 0100-giac-1.js |
| exactCame | 5964 | 3 | — | 0100-giac-1.js |
| commitWork | 5967 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6252 | 1 | — | 0100-giac-1.js |
| keptStale | 6253 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6257 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6261 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6272 | 11 | — | 0100-giac-1.js |
| keepLine | 6283 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6324 | 20 | — | 0100-giac-1.js |
| releaseKept | 6346 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6378 | 1 | — | 0100-giac-1.js |
| keptCut | 6385 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6436 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6461 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6494 | 16 | — | 0100-giac-1.js |
| definitionKept | 6512 | 23 | — | 0100-giac-1.js |
| definitionMade | 6535 | 11 | — | 0100-giac-1.js |
| setInput | 6546 | 12 | — | 0100-giac-1.js |
| hasAns | 6564 | 1 | — | 0110-giac-2.js |
| ansResolved | 6565 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6586 | 7 | — | 0110-giac-2.js |
| announce | 6618 | 7 | — | 0110-giac-2.js |
| formBoxes | 6651 | 1 | — | 0110-giac-2.js |
| cfRow | 6653 | 1 | — | 0110-giac-2.js |
| cfCol | 6654 | 1 | — | 0110-giac-2.js |
| cfOp | 6655 | 1 | — | 0110-giac-2.js |
| cfBig | 6656 | 1 | — | 0110-giac-2.js |
| cfT | 6657 | 1 | — | 0110-giac-2.js |
| cfLbl | 6658 | 1 | — | 0110-giac-2.js |
| textWidth | 6758 | 1 | — | 0110-giac-2.js |
| cfTeX | 6760 | 1 | — | 0110-giac-2.js |
| renderTeX | 6761 | 4 | — | 0110-giac-2.js |
| scanBox | 6769 | 11 | — | 0110-giac-2.js |
| boxText | 6781 | 5 | — | 0110-giac-2.js |
| asUnknown | 6789 | 5 | — | 0110-giac-2.js |
| formUnknown | 6797 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6799 | 9 | — | 0110-giac-2.js |
| formVar | 6809 | 5 | — | 0110-giac-2.js |
| formValue | 6814 | 10 | — | 0110-giac-2.js |
| eqNames | 6825 | 4 | — | 0110-giac-2.js |
| countEq | 6829 | 1 | — | 0110-giac-2.js |
| formProblems | 6831 | 36 | — | 0110-giac-2.js |
| formMissing | 6868 | 9 | — | 0110-giac-2.js |
| openForm | 6878 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7001 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7063 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7087 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7137 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7141 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7176 | 7 | — | 0110-giac-2.js |
| showCellPos | 7183 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7188 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7217 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7227 | 1 | — | 0110-giac-2.js |
| buildEquations | 7228 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7262 | 2 | — | 0110-giac-2.js |
| removeEquation | 7264 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7275 | 6 | — | 0110-giac-2.js |
| eqSide | 7282 | 5 | — | 0110-giac-2.js |
| solveExpr | 7287 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7301 | 4 | — | 0110-giac-2.js |
| closeForm | 7305 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7317 | 4 | — | 0110-giac-2.js |
| focusBox | 7324 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7333 | 11 | — | 0110-giac-2.js |
| formEnter | 7347 | 17 | — | 0110-giac-2.js |
| formChanged | 7364 | 68 | — | 0110-giac-2.js |
| revealResult | 7436 | 14 | — | 0110-giac-2.js |
| formInsert | 7451 | 17 | — | 0110-giac-2.js |
| formCalculate | 7468 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7501 | 8 | — | 0110-giac-2.js |
| formRestore | 7509 | 8 | — | 0110-giac-2.js |
| formRemember | 7518 | 19 | — | 0110-giac-2.js |
| keepDraft | 7540 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7545 | 5 | — | 0110-giac-2.js |
| formStep | 7551 | 14 | — | 0110-giac-2.js |
| formClear | 7565 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7576 | 23 | — | 0110-giac-2.js |
| matrixCells | 7600 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7610 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7623 | 8 | — | 0110-giac-2.js |
| tableIn | 7640 | 18 | — | 0110-giac-2.js |
| splitRow | 7658 | 1 | — | 0110-giac-2.js |
| pasteValue | 7674 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7682 | 10 | — | 0110-giac-2.js |
| pastedValues | 7693 | 7 | — | 0110-giac-2.js |
| pastedCells | 7701 | 8 | — | 0110-giac-2.js |
| pasteText | 7711 | 6 | — | 0110-giac-2.js |
| clipApi | 7720 | 1 | — | 0110-giac-2.js |
| clipShow | 7723 | 4 | — | 0110-giac-2.js |
| clipLook | 7727 | 8 | — | 0110-giac-2.js |
| clipPaste | 7735 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7748 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7817 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7826 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7855 | 27 | — | 0110-giac-2.js |
| parseBlock | 7883 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7897 | 21 | — | 0110-giac-2.js |
| formPaste | 7918 | 28 | — | 0110-giac-2.js |
| splitTop | 7948 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7959 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8002 | 9 | — | 0110-giac-2.js |
| hasX | 8017 | 1 | — | 0110-giac-2.js |
| r6 | 8018 | 1 | — | 0110-giac-2.js |
| eqVars | 8019 | 4 | — | 0110-giac-2.js |
| formGraphable | 8023 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8043 | 12 | — | 0110-giac-2.js |
| around | 8055 | 1 | — | 0110-giac-2.js |
| pairText | 8057 | 1 | — | 0110-giac-2.js |
| formGraph | 8058 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8142 | 11 | — | 0120-giac-3.js |
| plotSystem | 8154 | 15 | — | 0120-giac-3.js |
| matrixRows | 8180 | 15 | — | 0120-giac-3.js |
| graphRoute | 8195 | 39 | — | 0120-giac-3.js |
| graphOf | 8234 | 23 | — | 0120-giac-3.js |
| graphLabel | 8258 | 2 | — | 0120-giac-3.js |
| plottable | 8265 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8274 | 1 | — | 0120-giac-3.js |
| beforeClose | 8276 | 4 | — | 0120-giac-3.js |
| selectBox | 8282 | 17 | — | 0120-giac-3.js |
| firstPart | 8301 | 1 | — | 0120-giac-3.js |
| referenceParts | 8315 | 1 | — | 0120-giac-3.js |
| referenceText | 8316 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8317 | 1 | — | 0120-giac-3.js |
| lineRefs | 8319 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8320 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8347 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8369 | 1 | — | 0120-giac-3.js |
| asValue | 8372 | 1 | — | 0120-giac-3.js |
| refsPut | 8374 | 23 | — | 0120-giac-3.js |
| putAns | 8403 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8414 | 1 | — | 0120-giac-3.js |
| isOwnName | 8425 | 1 | — | 0120-giac-3.js |
| ansApart | 8426 | 1 | — | 0120-giac-3.js |
| ansFixed | 8427 | 12 | — | 0120-giac-3.js |
| ansNot | 8439 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8453 | 1 | — | 0120-giac-3.js |
| hasConstant | 8486 | 4 | — | 0120-giac-3.js |
| rowValue | 8491 | 9 | — | 0120-giac-3.js |
| wrapValue | 8505 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8508 | 7 | — | 0120-giac-3.js |
| roundHowText | 8516 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8522 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8528 | 1 | — | 0120-giac-3.js |
| sureZeros | 8533 | 6 | — | 0120-giac-3.js |
| endsOf | 8540 | 4 | — | 0120-giac-3.js |
| farFrom | 8545 | 8 | — | 0120-giac-3.js |
| halfUlp | 8554 | 1 | — | 0120-giac-3.js |
| keptValue | 8562 | 11 | — | 0120-giac-3.js |
| applyUnc | 8575 | 1 | — | 0120-giac-3.js |
| settlePM | 8580 | 1 | — | 0120-giac-3.js |
| settleUnc | 8585 | 24 | — | 0120-giac-3.js |
| pmRight | 8626 | 1 | — | 0120-giac-3.js |
| lossKind | 8627 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8642 | 1 | — | 0120-giac-3.js |
| lossFound | 8646 | 18 | — | 0120-giac-3.js |
| settleLoss | 8666 | 35 | — | 0120-giac-3.js |
| lossPreview | 8703 | 6 | — | 0120-giac-3.js |
| decParts | 8711 | 1 | — | 0120-giac-3.js |
| sigDigits | 8713 | 1 | — | 0120-giac-3.js |
| roundSig | 8715 | 1 | — | 0120-giac-3.js |
| decAgree | 8717 | 1 | — | 0120-giac-3.js |
| curPrecision | 8719 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8723 | 1 | — | 0120-giac-3.js |
| ansBack | 8739 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8756 | 1 | — | 0120-giac-3.js |
| bigGet | 8762 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8765 | 1 | — | 0120-giac-3.js |
| bigTried | 8766 | 1 | — | 0120-giac-3.js |
| hpGet | 8767 | 1 | — | 0120-giac-3.js |
| selUnc | 8771 | 5 | — | 0120-giac-3.js |
| lineUsable | 8777 | 1 | — | 0120-giac-3.js |
| refApprox | 8779 | 7 | — | 0120-giac-3.js |
| refineRefs | 8790 | 36 | — | 0120-giac-3.js |
| askExact | 8836 | 8 | — | 0120-giac-3.js |
| askValue | 8844 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8860 | 23 | — | 0120-giac-3.js |
| knowSure | 8885 | 26 | — | 0120-giac-3.js |
| sureRefs | 8912 | 6 | — | 0120-giac-3.js |
| lineAgain | 8923 | 1 | — | 0120-giac-3.js |
| ungrouped | 8924 | 1 | — | 0120-giac-3.js |
| bigExact | 8925 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8966 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8978 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8984 | 4 | — | 0120-giac-3.js |
| insertResult | 8989 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 9028 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9037 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9039 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9045 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9046 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9054 | 1 | — | 0120-giac-3.js |
| renderHistory | 9062 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9101 | 6 | — | 0120-giac-3.js |
| drawOlder | 9107 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9125 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9129 | 12 | — | 0120-giac-3.js |
| historyItem | 9142 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9205 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9231 | 16 | — | 0120-giac-3.js |
| oneItems | 9254 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9255 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9256 | 11 | — | 0120-giac-3.js |
| oneLines | 9267 | 14 | — | 0120-giac-3.js |
| edgeFade | 9283 | 6 | — | 0120-giac-3.js |
| fadeSel | 9293 | 1 | — | 0120-giac-3.js |
| fadesIn | 9294 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9307 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9320 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9351 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9403 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9404 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9412 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9447 | 1 | — | 0120-giac-3.js |
| historyMenu | 9448 | 93 | — | 0120-giac-3.js |
| functionOfX | 9543 | 8 | — | 0120-giac-3.js |
| outerParens | 9552 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9567 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9626 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9636 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9648 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9663 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9668 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9681 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9683 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9696 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9699 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9720 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9726 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9727 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9734 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9764 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9765 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9769 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9787 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9905 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9953 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10144 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10206 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10241 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10262 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11376 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11390 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11393 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11399 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11400 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11417 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11421 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11422 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11434 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11444 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11506 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11546 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11679 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11721 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11728 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11729 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11741 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11742 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11743 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11744 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11750 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11776 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11790 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11797 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11813 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11882 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11924 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11933 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11942 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11951 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11961 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11977 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11985 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11991 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12007 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 12012 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12024 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12025 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12027 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12030 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12036 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12049 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12050 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12052 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12059 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12080 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12091 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12102 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12123 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12133 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12143 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12150 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12158 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12159 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12208 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12212 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12222 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12271 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12289 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12290 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12291 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12292 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12295 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12300 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12307 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12310 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12323 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12325 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12336 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12344 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12372 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12374 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12388 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12404 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12438 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12452 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12459 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12460 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12472 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12477 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12639 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12649 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12667 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12676 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12697 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12703 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12724 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12730 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12740 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12755 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12788 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12793 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12832 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12862 | 4 | — | 0150-a-line-of-the.js |
| layers | 12866 | 17 | — | 0150-a-line-of-the.js |
| panel | 12885 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12930 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13005 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13036 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13053 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13104 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13134 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13161 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13166 | 14 | — | 0160-examples.js |
| runStarter | 13180 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13190 | 1 | — | 0160-examples.js |
| useExample | 13332 | 4 | — | 0160-examples.js |
| openExamples | 13336 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13372 | 8 | — | 0170-catalogs.js |
| readCatalog | 13387 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13453 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13461 | 7 | — | 0170-catalogs.js |
| catName | 13509 | 1 | — | 0170-catalogs.js |
| openCatalog | 13679 | 67 | — | 0170-catalogs.js |
| localName | 13751 | 8 | — | 0170-catalogs.js |
| catalogRow | 13759 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13799 | 6 | — | 0170-catalogs.js |
| argSep | 13807 | 1 | — | 0170-catalogs.js |
| syntaxText | 13808 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13819 | 4 | — | 0170-catalogs.js |
| useItem | 13823 | 5 | — | 0170-catalogs.js |
| unitText | 13866 | 5 | — | 0170-catalogs.js |
| loadSugData | 13871 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13878 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13906 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13922 | 15 | — | 0170-catalogs.js |
| unitsIn | 13939 | 14 | — | 0170-catalogs.js |
| unitNote | 13953 | 1 | — | 0170-catalogs.js |
| conversionChips | 13993 | 13 | — | 0170-catalogs.js |
| nameChips | 14008 | 40 | — | 0170-catalogs.js |
| unitCategory | 14049 | 4 | — | 0170-catalogs.js |
| showSuggest | 14053 | 11 | — | 0170-catalogs.js |
| applySuggest | 14065 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14092 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14134 | 62 | — | 0170-catalogs.js |
| argContext | 14202 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14220 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14257 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14289 | 1 | — | 0180-plot.js |
| topParts | 14291 | 12 | — | 0180-plot.js |
| topEquals | 14304 | 9 | — | 0180-plot.js |
| polarText | 14314 | 1 | — | 0180-plot.js |
| lineItems | 14316 | 28 | — | 0180-plot.js |
| equal2dKey | 14348 | 1 | — | 0180-plot.js |
| equal2dFor | 14349 | 9 | — | 0180-plot.js |
| plotItems | 14358 | 7 | — | 0180-plot.js |
| itemDefines | 14368 | 1 | — | 0180-plot.js |
| boxKind | 14383 | 1 | — | 0180-plot.js |
| tRange | 14385 | 1 | — | 0180-plot.js |
| sampleCurve | 14387 | 28 | — | 0180-plot.js |
| marchCells | 14417 | 48 | — | 0180-plot.js |
| gridAxis | 14465 | 1 | — | 0180-plot.js |
| computeImplicit | 14467 | 50 | — | 0180-plot.js |
| implicitWindow | 14518 | 8 | — | 0180-plot.js |
| shownExpr | 14529 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14541 | 1 | — | 0190-sliders.js |
| fkLetters | 14544 | 4 | — | 0190-sliders.js |
| sliderLetters | 14548 | 10 | — | 0190-sliders.js |
| withSliders | 14559 | 4 | — | 0190-sliders.js |
| sliderOf | 14566 | 9 | — | 0190-sliders.js |
| sliderSet | 14575 | 5 | — | 0190-sliders.js |
| sliderValues | 14580 | 5 | — | 0190-sliders.js |
| sliderShown | 14585 | 1 | — | 0190-sliders.js |
| sliderBox | 14588 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14716 | 22 | — | 0190-sliders.js |
| sliderGif | 14740 | 39 | — | 0190-sliders.js |
| frameWithBand | 14780 | 12 | — | 0190-sliders.js |
| closedCurve | 14794 | 6 | — | 0190-sliders.js |
| selfCrossings | 14806 | 35 | — | 0190-sliders.js |
| crossesItself | 14841 | 40 | — | 0190-sliders.js |
| polarCover | 14890 | 42 | — | 0190-sliders.js |
| overlapShare | 14932 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14972 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15003 | 1 | — | 0190-sliders.js |
| curveValue | 15004 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15025 | 23 | — | 0190-sliders.js |
| computeCurves | 15048 | 12 | — | 0190-sliders.js |
| curvesBox | 15061 | 8 | — | 0190-sliders.js |
| drawCurves | 15069 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15089 | 10 | — | 0190-sliders.js |
| openPlot | 15099 | 213 | — | 0190-sliders.js |
| openPlotWith | 15320 | 30 | — | 0190-sliders.js |
| askEngine | 15355 | 4 | — | 0190-sliders.js |
| askNumber | 15364 | 4 | — | 0190-sliders.js |
| askText | 15370 | 1 | — | 0190-sliders.js |
| withoutC | 15374 | 8 | — | 0190-sliders.js |
| applyPending | 15383 | 45 | — | 0190-sliders.js |
| compute | 15428 | 98 | — | 0190-sliders.js |
| autoView | 15526 | 50 | — | 0190-sliders.js |
| ctlRoom | 15577 | 4 | — | 0190-sliders.js |
| withoutRoom | 15582 | 5 | — | 0190-sliders.js |
| gifRoom | 15588 | 5 | — | 0190-sliders.js |
| niceStep | 15593 | 6 | — | 0190-sliders.js |
| fmt | 15600 | 7 | — | 0190-sliders.js |
| gridValues | 15609 | 8 | — | 0190-sliders.js |
| viewOk | 15618 | 4 | — | 0190-sliders.js |
| draw | 15622 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15733 | 27 | — | 0190-sliders.js |
| shortValue | 15762 | 10 | — | 0190-sliders.js |
| zoom | 15772 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15803 | 134 | — | 0190-sliders.js |
| showPoint | 15937 | 22 | — | 0190-sliders.js |
| setItems | 15960 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15992 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16040 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16041 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16046 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16062 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16066 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16067 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16082 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16111 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16125 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16150 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16212 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16217 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16218 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16220 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16224 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16236 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16250 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16256 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16265 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16291 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16309 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16333 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16345 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16354 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16357 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16359 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16367 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16387 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16410 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16418 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16420 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16434 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16460 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16462 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16468 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16490 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16492 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16512 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16535 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16541 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16548 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16570 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16601 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16607 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16617 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16649 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16669 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16671 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16681 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16699 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16707 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16714 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16731 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16743 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16756 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16758 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16763 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16769 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16770 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16772 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16773 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16780 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16790 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16798 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16850 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16871 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16876 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16884 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16899 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16931 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17000 | 65 | — | 0230-area.js |
| syncAreaBox | 17066 | 8 | — | 0230-area.js |
| setAreaOpen | 17076 | 11 | — | 0230-area.js |
| revToggled | 17089 | 11 | — | 0230-area.js |
| revFailed | 17108 | 6 | — | 0230-area.js |
| revLit | 17114 | 1 | — | 0230-area.js |
| revTo3d | 17115 | 25 | — | 0230-area.js |
| revHint | 17142 | 13 | — | 0230-area.js |
| revReady | 17157 | 7 | — | 0230-area.js |
| buildShapes | 17168 | 27 | — | 0230-area.js |
| buildShapes2d | 17195 | 1 | — | 0230-area.js |
| drawShape2d | 17198 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17210 | 23 | — | 0230-area.js |
| areaG | 17233 | 1 | — | 0230-area.js |
| areaTyped | 17237 | 1 | — | 0230-area.js |
| areaPairChanged | 17238 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17310 | 16 | — | 0230-area.js |
| findCrossings | 17330 | 44 | — | 0230-area.js |
| crossingsOver | 17377 | 12 | — | 0230-area.js |
| short | 17390 | 1 | — | 0230-area.js |
| splitRoots | 17392 | 8 | — | 0230-area.js |
| computeArea | 17403 | 12 | — | 0230-area.js |
| areaNotDrawn | 17416 | 10 | — | 0230-area.js |
| areaKey | 17427 | 4 | — | 0230-area.js |
| showAreaMode | 17431 | 7 | — | 0230-area.js |
| setAreaMode | 17438 | 11 | — | 0230-area.js |
| revealArea | 17450 | 9 | — | 0230-area.js |
| computeAreaOnly | 17460 | 95 | — | 0230-area.js |
| seriesY | 17557 | 11 | — | 0230-area.js |
| drawArea | 17568 | 88 | — | 0230-area.js |
| fmtK | 17657 | 5 | — | 0230-area.js |
| revState | 17663 | 4 | — | 0230-area.js |
| revUndoable | 17667 | 12 | — | 0230-area.js |
| revRestore | 17679 | 7 | — | 0230-area.js |
| revOpen | 17687 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17706 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17707 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17709 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17714 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17726 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17729 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17742 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17757 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17806 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17813 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17820 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17831 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17854 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17875 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17889 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17899 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17903 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17958 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17960 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18106 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18133 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18224 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18370 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18402 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18415 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18431 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18432 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18434 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18446 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18459 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18466 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18470 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18481 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18687 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18704 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18870 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18888 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18891 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18915 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18935 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18942 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18967 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18980 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19046 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19159 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19194 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19207 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19237 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19259 | 1 | — | 0260-volume.js |
| shapeTo3d | 19261 | 7 | — | 0260-volume.js |
| buildVolume3d | 19268 | 146 | — | 0260-volume.js |
| volumeAuto | 19416 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19428 | 7 | — | 0260-volume.js |
| drawSphere | 19437 | 26 | — | 0260-volume.js |
| clearVolume | 19464 | 8 | — | 0260-volume.js |
| setVolumeShade | 19474 | 15 | — | 0260-volume.js |
| solidNow | 19497 | 7 | — | 0260-volume.js |
| showSolidValues | 19504 | 17 | — | 0260-volume.js |
| solidRefresh | 19522 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19527 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19534 | 30 | — | 0260-volume.js |
| volumeSetup | 19565 | 10 | — | 0260-volume.js |
| realRegion | 19585 | 10 | — | 0260-volume.js |
| findRealRegion | 19595 | 58 | — | 0260-volume.js |
| signChanges | 19654 | 9 | — | 0260-volume.js |
| polar | 19663 | 1 | — | 0260-volume.js |
| regionExpr | 19666 | 6 | — | 0260-volume.js |
| regionNumeric | 19674 | 10 | — | 0260-volume.js |
| regionDigits | 19685 | 1 | — | 0260-volume.js |
| regionExact | 19691 | 1 | — | 0260-volume.js |
| regionIntegral | 19694 | 8 | — | 0260-volume.js |
| aboutValue | 19703 | 1 | — | 0260-volume.js |
| computeVolume | 19706 | 32 | — | 0260-volume.js |
| encOffer | 19741 | 9 | — | 0260-volume.js |
| computeSurface | 19752 | 71 | — | 0260-volume.js |
| encD | 19846 | 1 | — | 0260-volume.js |
| encGrid | 19848 | 5 | — | 0260-volume.js |
| encParts | 19854 | 22 | — | 0260-volume.js |
| encEdge | 19878 | 14 | — | 0260-volume.js |
| nearSimples | 19893 | 12 | — | 0260-volume.js |
| nearSimple | 19905 | 1 | — | 0260-volume.js |
| shiftSq | 19907 | 1 | — | 0260-volume.js |
| encValues | 19909 | 1 | — | 0260-volume.js |
| encRound | 19911 | 39 | — | 0260-volume.js |
| encRect | 19952 | 33 | — | 0260-volume.js |
| encSum | 19987 | 28 | — | 0260-volume.js |
| encNumeric | 20017 | 6 | — | 0260-volume.js |
| encText | 20024 | 12 | — | 0260-volume.js |
| encExpr | 20038 | 13 | — | 0260-volume.js |
| encIntegral | 20053 | 20 | — | 0260-volume.js |
| encRegion | 20076 | 34 | — | 0260-volume.js |
| computeEnclosed | 20111 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20201 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20202 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20215 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20227 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20248 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20250 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20350 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20423 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20440 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20440 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20442 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20450 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20465 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20473 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20479 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20514 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20524 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20536 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20620 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20626 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20635 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20714 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20716 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20725 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20750 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20781 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20847 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20867 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20880 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20891 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20892 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20898 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20956 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20957 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20957 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20958 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20959 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20960 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20961 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20998 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21012 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21013 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21019 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21043 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21052 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21087 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21094 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21097 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21104 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21122 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21129 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21157 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21163 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21164 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21354 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21367 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21417 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21425 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21441 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21475 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21493 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21494 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21501 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21507 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21519 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21524 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21539 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21558 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21579 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21629 | 10 | — | 0290-3d-plot-1.js |
| labText | 21640 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21643 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21644 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21655 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21670 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21675 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21694 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21709 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21738 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21740 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21742 | 1 | — | 0290-3d-plot-1.js |
| digits | 21744 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21754 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21758 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21765 | 29 | — | 0290-3d-plot-1.js |
| digText | 21795 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21804 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21806 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21808 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21812 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21824 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21904 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21913 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21929 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21936 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22109 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22136 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22165 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22186 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22198 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22211 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22224 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22282 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22285 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22314 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22392 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22423 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22464 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22509 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22516 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22522 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22531 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22536 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22542 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22543 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22544 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22548 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22549 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22550 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22558 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22610 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22634 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22691 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22721 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22754 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22778 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22785 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22844 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22851 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23062 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23081 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23124 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23127 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23128 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23130 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23134 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23140 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23255 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23304 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23324 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23459 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23472 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23529 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23650 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23815 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23858 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24059 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24080 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24082 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24093 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24112 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24143 | 1 | — | 0310-3d-plot-3.js |
| pp | 24145 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24148 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24155 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24165 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24172 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24210 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24250 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24258 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24265 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24295 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24297 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24304 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24321 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24335 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24410 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24525 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24595 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24624 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24677 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24702 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24761 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24773 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25025 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25029 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25816 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25829 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25850 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25881 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26101 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26102 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26104 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26113 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26114 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26116 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26119 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26120 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26126 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26137 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26138 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26151 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26184 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26198 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26218 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26241 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26265 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26285 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26302 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26307 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26313 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26327 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26328 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26345 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26371 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26385 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26409 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26422 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26449 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26993 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26999 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27003 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27004 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27005 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27011 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27030 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27088 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27092 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27098 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27106 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27119 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27324 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27381 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27384 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27387 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27388 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27389 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27415 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27422 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27434 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27443 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27463 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27486 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27492 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27496 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27515 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27553 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27597 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27631 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27633 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27634 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27640 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27642 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27654 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27667 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27679 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27690 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27709 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27722 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27744 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27751 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27763 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27768 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27813 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27841 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27856 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27904 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28152 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28177 | 14 | — | 0380-user-definitions.js |
| noteNames | 28192 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28211 | 8 | — | 0380-user-definitions.js |
| noArgument | 28220 | 1 | — | 0380-user-definitions.js |
| savedForm | 28222 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28227 | 30 | — | 0380-user-definitions.js |
| renameDef | 28261 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28272 | 5 | — | 0380-user-definitions.js |
| defsNow | 28310 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28316 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28332 | 1 | — | 0380-user-definitions.js |
| openDefs | 28333 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28488 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28496 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28515 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28543 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28553 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28554 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28563 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28574 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28584 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28628 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28649 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28661 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28674 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28687 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28688 | 28 | — | 0400-history-search-selection.js |
| selKey | 28721 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28722 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28746 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28771 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28779 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28808 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28815 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28829 | 15 | — | 0400-history-search-selection.js |
| selMore | 28844 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28917 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28922 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28934 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28935 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28951 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28960 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28990 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29004 | 7 | — | 0410-memory-keys.js |
| showMemory | 29011 | 12 | — | 0410-memory-keys.js |
| memOp | 29029 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29049 | 1 | — | 0410-memory-keys.js |
| memRecall | 29058 | 3 | — | 0410-memory-keys.js |
| memAdd | 29063 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29133 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29148 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29165 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29170 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29187 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29197 | 5 | — | 0420-what-is-new.js |
| CARDS | 29204 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29212 | 5 | — | 0420-what-is-new.js |
| closeNews | 29219 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29220 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29264 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29287 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29288 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29291 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29302 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29304 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29332 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29338 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29346 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29351 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29360 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29410 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29412 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29428 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29438 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29448 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29456 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29458 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29479 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29501 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29519 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29528 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29545 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29548 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29554 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29563 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29573 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29584 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29609 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29613 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29620 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29641 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29642 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29656 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29662 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29668 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29683 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29787 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29794 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29822 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29828 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29837 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29844 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29851 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29857 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29862 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29867 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29868 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29869 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29878 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29883 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29894 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29901 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29925 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29928 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29945 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29976 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29986 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29991 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29994 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29997 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30001 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30012 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30031 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30253 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30270 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30272 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30280 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30284 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30291 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30300 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30307 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30314 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30337 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30338 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30342 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30354 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30368 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30430 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30463 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30550 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30563 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30600 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30602 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30604 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30607 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30614 | 1 | — | 0440-everyday-calculations.js |
| grown | 30617 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30619 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30698 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30700 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30739 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30746 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30748 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30749 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30751 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30751 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30753 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30755 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30758 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30762 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30762 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30764 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30765 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30766 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30768 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30770 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30783 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30787 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30788 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30792 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30851 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30861 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30871 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30969 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31043 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31092 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31169 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31213 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31223 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31283 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31290 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31292 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31312 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31313 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31314 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31316 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31319 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31320 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31366 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31381 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31385 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31391 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31397 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31444 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31460 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31462 | 5 | — | 0460-statistics-1.js |
| statNum | 31468 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31483 | 5 | — | 0460-statistics-1.js |
| statVal | 31492 | 4 | — | 0460-statistics-1.js |
| statPlain | 31504 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31515 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31527 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31539 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31552 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31559 | 4 | — | 0460-statistics-1.js |
| statMedian | 31569 | 1 | — | 0460-statistics-1.js |
| statSum | 31573 | 5 | — | 0460-statistics-1.js |
| statOne | 31579 | 17 | — | 0460-statistics-1.js |
| allSame | 31599 | 1 | — | 0460-statistics-1.js |
| statLine | 31602 | 17 | — | 0460-statistics-1.js |
| statR2 | 31621 | 10 | — | 0460-statistics-1.js |
| statModels | 31632 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31749 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31763 | 1 | — | 0460-statistics-1.js |
| notePut | 31764 | 1 | — | 0460-statistics-1.js |
| noteSum | 31765 | 1 | — | 0460-statistics-1.js |
| cellPut | 31768 | 1 | — | 0460-statistics-1.js |
| cellSum | 31769 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31770 | 21 | — | 0460-statistics-1.js |
| slipKey | 31819 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31821 | 155 | — | 0460-statistics-1.js |
| importDecode | 31993 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32011 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32032 | 7 | — | 0460-statistics-1.js |
| importParse | 32040 | 33 | — | 0460-statistics-1.js |
| importFailText | 32073 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32087 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32102 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32178 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32202 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32208 | 2 | — | 0460-statistics-1.js |
| noteWord | 32212 | 1 | — | 0460-statistics-1.js |
| noteUses | 32214 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32228 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32918 | 9 | — | 0470-statistics-2.js |
| DISTS | 32928 | 7 | — | 0470-statistics-2.js |
| distCheck | 32937 | 7 | — | 0470-statistics-2.js |
| distPdf | 32945 | 14 | — | 0470-statistics-2.js |
| distMoments | 32980 | 7 | — | 0470-statistics-2.js |
| distRange | 32987 | 8 | — | 0470-statistics-2.js |
| distExpr | 33001 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33016 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33036 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33079 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33107 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33123 | 8 | — | 0470-statistics-2.js |
| tickNum | 33131 | 1 | — | 0470-statistics-2.js |
| binStep | 33135 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33146 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33148 | 1 | — | 0470-statistics-2.js |
| statsNow | 33154 | 1 | — | 0470-statistics-2.js |
| statsWith | 33161 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33173 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33196 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33210 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33964 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33970 | 5 | — | 0470-statistics-2.js |
| unitKind | 33988 | 1 | — | 0470-statistics-2.js |
| convUnits | 33991 | 1 | — | 0470-statistics-2.js |
| unitShort | 33993 | 1 | — | 0470-statistics-2.js |
| unitName | 33995 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33997 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33998 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34000 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34002 | 4 | — | 0470-statistics-2.js |
| plainText | 34012 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34014 | 6 | — | 0470-statistics-2.js |
| currencySign | 34021 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34028 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34034 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34036 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34039 | 1 | — | 0470-statistics-2.js |
| unitParts | 34041 | 13 | — | 0470-statistics-2.js |
| unitWords | 34055 | 1 | — | 0470-statistics-2.js |
| unitFind | 34057 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34079 | 33 | — | 0470-statistics-2.js |
| openConverter | 34114 | 5 | — | 0470-statistics-2.js |
| convertPane | 34126 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34133 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34595 | 6 | — | 0480-tools-1.js |
| toolTexts | 34606 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34619 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34628 | 4 | — | 0480-tools-1.js |
| toolMoment | 34637 | 1 | — | 0480-tools-1.js |
| toolCopy | 34638 | 1 | — | 0480-tools-1.js |
| toolKeep | 34639 | 1 | — | 0480-tools-1.js |
| toolMemo | 34641 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34642 | 1 | — | 0480-tools-1.js |
| itApi | 34643 | 8 | — | 0480-tools-1.js |
| loadCAD | 34652 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34658 | 4 | — | 0480-tools-1.js |
| cadApi | 34662 | 12 | — | 0480-tools-1.js |
| openCAD | 34674 | 4 | — | 0480-tools-1.js |
| pickCad | 34680 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34705 | 8 | — | 0480-tools-1.js |
| cadArrived | 34713 | 26 | — | 0480-tools-1.js |
| loadAR | 34740 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34743 | 4 | — | 0480-tools-1.js |
| arApi | 34749 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34756 | 3 | — | 0480-tools-1.js |
| loadTech | 34762 | 4 | — | 0480-tools-1.js |
| jsonOf | 34766 | 1 | — | 0480-tools-1.js |
| techApi | 34767 | 23 | — | 0480-tools-1.js |
| openTech | 34790 | 3 | — | 0480-tools-1.js |
| openToolLine | 34794 | 1 | — | 0480-tools-1.js |
| itKindOf | 34799 | 17 | — | 0480-tools-1.js |
| itWork | 34816 | 4 | — | 0480-tools-1.js |
| itPreview | 34821 | 8 | — | 0480-tools-1.js |
| itCommit | 34830 | 13 | — | 0480-tools-1.js |
| updateItBand | 34846 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34862 | 3 | — | 0480-tools-1.js |
| useTool | 34865 | 12 | — | 0480-tools-1.js |
| toolRow | 34877 | 5 | — | 0480-tools-1.js |
| openTools | 34883 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34951 | 2 | — | 0480-tools-1.js |
| PV | 34954 | 23 | — | 0480-tools-1.js |
| PHYS | 34979 | 146 | — | 0480-tools-1.js |
| typedSig | 35127 | 8 | — | 0480-tools-1.js |
| sigRound | 35139 | 17 | — | 0480-tools-1.js |
| unitShow | 35157 | 1 | — | 0480-tools-1.js |
| supNum | 35158 | 1 | — | 0480-tools-1.js |
| unitDim | 35161 | 8 | — | 0480-tools-1.js |
| closedExpr | 35172 | 1 | — | 0480-tools-1.js |
| physValue | 35173 | 16 | — | 0480-tools-1.js |
| physParse | 35190 | 6 | — | 0480-tools-1.js |
| physAsk | 35209 | 1 | — | 0480-tools-1.js |
| physGate | 35211 | 21 | — | 0480-tools-1.js |
| physSolve | 35232 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35284 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35481 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35482 | 1 | — | 0480-tools-1.js |
| prRng | 35485 | 5 | — | 0480-tools-1.js |
| prGcd | 35490 | 1 | — | 0480-tools-1.js |
| prQ | 35491 | 1 | — | 0480-tools-1.js |
| prQtext | 35492 | 1 | — | 0480-tools-1.js |
| prPoly | 35495 | 9 | — | 0480-tools-1.js |
| prMake | 35505 | 75 | — | 0480-tools-1.js |
| prSteps | 35581 | 1 | — | 0480-tools-1.js |
| prAsk | 35582 | 6 | — | 0480-tools-1.js |
| prAnswer | 35589 | 8 | — | 0480-tools-1.js |
| prParts | 35598 | 7 | — | 0480-tools-1.js |
| prJudge | 35606 | 23 | — | 0480-tools-1.js |
| prHint | 35630 | 11 | — | 0480-tools-1.js |
| prRedo | 35641 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35642 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35643 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35647 | 2 | — | 0480-tools-1.js |
| prIsIT | 35649 | 1 | — | 0480-tools-1.js |
| prSub | 35650 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35651 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35652 | 76 | — | 0480-tools-1.js |
| prAskIT | 35728 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35754 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35766 | 18 | — | 0480-tools-1.js |
| prHintIT | 35785 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35813 | 32 | — | 0480-tools-1.js |
| itGoName | 35961 | 6 | — | 0490-tools-2.js |
| itGo | 35967 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35972 | 23 | — | 0490-tools-2.js |
| openITIndex | 35995 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36009 | 13 | — | 0490-tools-2.js |
| prPrint | 36022 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36032 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36142 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36226 | 1 | — | 0490-tools-2.js |
| cardOf | 36235 | 1 | — | 0490-tools-2.js |
| levelName | 36236 | 1 | — | 0490-tools-2.js |
| openLearn | 36237 | 31 | — | 0490-tools-2.js |
| cardGraph | 36269 | 37 | — | 0490-tools-2.js |
| cardExample | 36310 | 18 | — | 0490-tools-2.js |
| cardSection | 36328 | 1 | — | 0490-tools-2.js |
| symLearned | 36345 | 1 | — | 0490-tools-2.js |
| symDictInto | 36346 | 25 | — | 0490-tools-2.js |
| symExample | 36375 | 7 | — | 0490-tools-2.js |
| symSlider | 36383 | 28 | — | 0490-tools-2.js |
| openSymCard | 36412 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36439 | 33 | — | 0490-tools-2.js |
| openCard | 36473 | 35 | — | 0490-tools-2.js |
| autoArgs | 36509 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36510 | 27 | — | 0490-tools-2.js |
| keyWhere | 36541 | 8 | — | 0490-tools-2.js |
| howShown | 36549 | 1 | — | 0490-tools-2.js |
| howGo | 36550 | 1 | — | 0490-tools-2.js |
| howRow | 36551 | 9 | — | 0490-tools-2.js |
| cardForLine | 36561 | 24 | — | 0490-tools-2.js |
| cardKeys | 36586 | 1 | — | 0490-tools-2.js |
| cardHow | 36591 | 7 | — | 0490-tools-2.js |
| lsE | 36599 | 1 | — | 0490-tools-2.js |
| lsS | 36600 | 1 | — | 0490-tools-2.js |
| ownText | 36602 | 1 | — | 0490-tools-2.js |
| lessonFill | 36613 | 10 | — | 0490-tools-2.js |
| prHow | 36625 | 1 | — | 0490-tools-2.js |
| unitSheet | 36628 | 10 | — | 0490-tools-2.js |
| newestLine | 36641 | 1 | — | 0490-tools-2.js |
| openToolId | 36642 | 1 | — | 0490-tools-2.js |
| open3dTry | 36651 | 7 | — | 0490-tools-2.js |
| needLine | 36658 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36659 | 36 | — | 0490-tools-2.js |
| openAppCard | 36695 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36714 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36719 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36727 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36739 | 8 | — | 0500-lists.js |
| openLists | 36747 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36771 | 2 | — | 0510-result-actions.js |
| copyActs | 36773 | 1 | — | 0510-result-actions.js |
| valueSheet | 36774 | 6 | — | 0510-result-actions.js |
| resultSheet | 36788 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36801 | 7 | — | 0510-result-actions.js |
| keepResult | 36816 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36826 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37002 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37210 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37252 | 1 | — | 0520-settings.js |
| updateChips | 37253 | 12 | — | 0520-settings.js |
| fitBar | 37273 | 6 | — | 0520-settings.js |
| fitEntry | 37298 | 28 | — | 0520-settings.js |
| fieldInSight | 37328 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37338 | 10 | — | 0520-settings.js |
| precisionOther | 37349 | 6 | — | 0520-settings.js |
| cycle | 37355 | 7 | — | 0520-settings.js |
| quickNow | 37366 | 1 | — | 0520-settings.js |
| quickSheet | 37367 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37389 | 6 | — | 0520-settings.js |
| saveSettings | 37400 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37418 | 5 | — | 0530-about.js |
| shareApp | 37424 | 6 | — | 0530-about.js |
| sendFeedback | 37432 | 9 | — | 0530-about.js |
| openAbout | 37441 | 53 | — | 0530-about.js |
| loadLicenses | 37495 | 10 | — | 0530-about.js |
| openLicenses | 37505 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37534 | 1 | — | 0540-pro.js |
| proPrompt | 37540 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37577 | 5 | — | 0540-pro.js |
| openTerms | 37585 | 1 | — | 0540-pro.js |
| cautionLine | 37591 | 4 | — | 0540-pro.js |
| joinSentences | 37596 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37601 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37613 | 1 | — | 0540-pro.js |
| PRO_LINE | 37615 | 24 | — | 0540-pro.js |
| PRO_INFO | 37640 | 32 | — | 0540-pro.js |
| proFeatures | 37676 | 7 | — | 0540-pro.js |
| proIco | 37706 | 6 | — | 0540-pro.js |
| freeFeatures | 37713 | 6 | — | 0540-pro.js |
| openPro | 37719 | 7 | — | 0540-pro.js |
| proStrip | 37730 | 18 | — | 0540-pro.js |
| fillPro | 37748 | 78 | — | 0540-pro.js |
| buyPro | 37826 | 4 | — | 0540-pro.js |
| restorePro | 37830 | 5 | — | 0540-pro.js |
| proChanged | 37836 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37852 | 30 | — | 0550-export.js |
| plainNumber | 37887 | 4 | — | 0550-export.js |
| clearHistImport | 37899 | 4 | histImport | 0550-export.js |
| importHistory | 37903 | 6 | histImport | 0550-export.js |
| csvContext | 37924 | 6 | — | 0550-export.js |
| readContext | 37930 | 13 | — | 0550-export.js |
| mapSnapshot | 37943 | 1 | — | 0550-export.js |
| fitFormOk | 37948 | 1 | — | 0550-export.js |
| histArith | 37949 | 1 | — | 0550-export.js |
| histValueOk | 37950 | 1 | — | 0550-export.js |
| saysExact | 37953 | 1 | — | 0550-export.js |
| keptValueOk | 37954 | 1 | — | 0550-export.js |
| histDec | 37962 | 1 | — | 0550-export.js |
| histKindCell | 37970 | 1 | — | 0550-export.js |
| histValueCell | 37978 | 1 | — | 0550-export.js |
| histSolFits | 37981 | 9 | — | 0550-export.js |
| histValueFits | 37993 | 21 | — | 0550-export.js |
| histToolFromFile | 38018 | 15 | — | 0550-export.js |
| exprForm | 38037 | 1 | — | 0550-export.js |
| histKeyExpr | 38038 | 1 | — | 0550-export.js |
| histFromComma | 38040 | 7 | — | 0550-export.js |
| histFromFile | 38051 | 6 | — | 0550-export.js |
| histExprFromFile | 38060 | 4 | — | 0550-export.js |
| histMinute | 38066 | 1 | — | 0550-export.js |
| histFileSame | 38079 | 23 | — | 0550-export.js |
| histAnswerKey | 38105 | 6 | — | 0550-export.js |
| histSameLine | 38114 | 2 | — | 0550-export.js |
| renumberRead | 38120 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38135 | 6 | — | 0550-export.js |
| parseHistoryFile | 38142 | 98 | — | 0550-export.js |
| histCsvKey | 38265 | 1 | — | 0550-export.js |
| readHistoryFile | 38274 | 85 | histPinned | 0550-export.js |
| historyFileText | 38363 | 1 | — | 0550-export.js |
| exportHistory | 38366 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38390 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38395 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38403 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38413 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38419 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38428 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38446 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38476 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38499 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38511 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38522 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38560 | 7 | — | 0570-back-pause.js |
| resetKeys | 38571 | 5 | — | 0570-back-pause.js |
| resetSheet | 38576 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38601 | 12 | — | 0570-back-pause.js |
| undoReady | 38615 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38619 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38621 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38624 | 7 | — | 0570-back-pause.js |
| resetAll | 38631 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38661 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38670 | 23 | — | 0570-back-pause.js |
| defsOf | 38693 | 1 | — | 0570-back-pause.js |
| namesGone | 38695 | 10 | — | 0570-back-pause.js |
| putBackLater | 38708 | 7 | — | 0570-back-pause.js |
| lostSheet | 38717 | 10 | — | 0570-back-pause.js |
| resetUndo | 38727 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38788 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38797 | 4 | — | 0570-back-pause.js |
| plainObj | 38801 | 1 | — | 0570-back-pause.js |
| keptInner | 38803 | 1 | — | 0570-back-pause.js |
| nameOk | 38805 | 1 | — | 0570-back-pause.js |
| textOk | 38806 | 1 | — | 0570-back-pause.js |
| defVarOk | 38807 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38808 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38811 | 2 | — | 0570-back-pause.js |
| backupValue | 38814 | 57 | — | 0570-back-pause.js |
| backupCheck | 38874 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38923 | 4 | — | 0570-back-pause.js |
| utf8Size | 38948 | 10 | — | 0570-back-pause.js |
| megabytes | 38958 | 1 | — | 0570-back-pause.js |
| groupedInt | 38959 | 1 | — | 0570-back-pause.js |
| backupOver | 38961 | 35 | — | 0570-back-pause.js |
| backupData | 38997 | 24 | — | 0570-back-pause.js |
| backupExport | 39021 | 31 | — | 0570-back-pause.js |
| backupSaved | 39053 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39067 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39085 | 13 | — | 0570-back-pause.js |
| backupArrived | 39099 | 7 | — | 0570-back-pause.js |
| backupSheet | 39107 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39137 | 1 | — | 0570-back-pause.js |
| defineEach | 39139 | 13 | — | 0570-back-pause.js |
| backupApply | 39152 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39203 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39204 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39237 | 3 | — | 0580-boot.js |
| activeSkin | 39240 | 1 | — | 0580-boot.js |
| skinFace | 39242 | 6 | — | 0580-boot.js |
| openSettingAt | 39249 | 8 | — | 0580-boot.js |
| openThemes | 39258 | 5 | — | 0580-boot.js |
| closeSkinTip | 39268 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39269 | 21 | skinTip | 0580-boot.js |
| tellBars | 39293 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39303 | 7 | — | 0580-boot.js |
| addKeyHint | 39311 | 4 | — | 0580-boot.js |
| syncKeyHints | 39315 | 6 | — | 0580-boot.js |
| fitKeyHints | 39323 | 13 | — | 0580-boot.js |
| applyTheme | 39337 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39368 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39393 | 19 | — | 0580-boot.js |
| chooseLanguage | 39415 | 5 | — | 0580-boot.js |
| langAutoLabel | 39421 | 5 | — | 0580-boot.js |
| langAutoNote | 39426 | 1 | — | 0580-boot.js |
| setLanguage | 39427 | 27 | — | 0580-boot.js |
| laterScript | 39483 | 23 | — | 0580-boot.js |
| holdTaps | 39508 | 18 | — | 0580-boot.js |
| readKatex | 39527 | 19 | — | 0580-boot.js |
| wordsMoved | 39550 | 7 | — | 0580-boot.js |
| afterStart | 39557 | 1 | — | 0580-boot.js |
| boot | 39558 | 34 | — | 0580-boot.js |
| startEngine | 39594 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39596 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39643 | 7 | — | 0580-boot.js |
