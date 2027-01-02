# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,569、ページの関数の一番上の関数 1,864、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25360 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 34006 | 753 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 33001 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26803 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6049 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34932 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30562 | 259 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 25104 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28270 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15371 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27476 | 211 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37870 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18809 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 24189 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 10060 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21493 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 36092 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 23182 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22265 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 19032 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12699 | 162 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23981 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32594 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28717 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19596 | 147 | volume (3D graph) | 0260-volume.js |
| PHYS | 35783 | 146 | tools | 0480-tools-1.js |
| revShells | 18288 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18552 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5347 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 16100 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12870 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2972 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1984 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1805 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11889 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1991 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2505 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28898 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9177 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 29041 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32873 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1988 | 65 | 2 | keepLine, releaseKept |
| histSel | 1965 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1993 | 8 | 2 | liveCell, liveCellOff |
| page | 2269 | 8 | 2 | setPage, settingsChanged |
| sugData | 14079 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1967 | 5 | 2 | memAdd, memOp |
| backupTip | 40088 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1965 | 4 | 2 | closeNews, showNews |
| fromBand | 1994 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5971 | 4 | 2 | commit, commitWork |
| stopping | 5971 | 4 | 2 | commit, commitWork |
| ansLater | 608 | 3 | 2 | ansAgain, ansBack |
| skinTip | 40153 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1993 | 2 | 2 | liveCell, liveCellOff |
| refitT | 993 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1079 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3788 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5971 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13386 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 14079 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38771 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39393 | 1 | 2 | fileSaved, saveText |
| S | 1042 | 80 | 1 | openSettings |
| NF | 1111 | 46 | 1 | applyNumFmt |
| commaMode | 1111 | 32 | 1 | applyNumFmt |
| engineReady | 3788 | 13 | 1 | tryEngine |
| ansNos | 1823 | 10 | 1 | setAnsNos |
| PRO | 1363 | 6 | 1 | proChanged |
| dualKeys | 2505 | 6 | 1 | applyDualKeys |
| rpnKeys | 2458 | 5 | 1 | buildKeypad |
| digitsSeen | 29971 | 4 | 1 | digitsMark |
| histQuery | 1965 | 3 | 1 | closeHistSearch |
| liveRes | 1992 | 3 | 1 | showPreview |
| histReveal | 1997 | 3 | 1 | revealHistLine |
| histTouching | 2007 | 3 | 1 | histTouchEnd |
| pinch | 2118 | 3 | 1 | bindPinch |
| engineName | 38283 | 3 | 1 | tryEngine |
| ansFromPage | 618 | 2 | 1 | setAnsFromPage |
| progEl | 2619 | 2 | 1 | progBand |
| rpnEl | 2819 | 2 | 1 | rpnPaint |
| previewTimer | 3788 | 2 | 1 | exprChanged |
| busyTimer | 5971 | 2 | 1 | commitWork |
| flashTimer | 6342 | 2 | 1 | flashRecorded |
| iRad | 16515 | 2 | 1 | computeCurveSolid |
| engineError | 38283 | 2 | 1 | tryEngine |
| heldTimer | 407 | 1 | 1 | heldNote |
| fitScales | 993 | 1 | 1 | applyTextSize |
| tapRef | 1991 | 1 | 1 | insertResult |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| placeToast | 355 | 9 | — | 0020-helpers.js |
| foot | 365 | 5 | — | 0020-helpers.js |
| toast | 375 | 11 | toastAt, toastTimer | 0020-helpers.js |
| heldNote | 408 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 413 | 7 | toastTimer | 0020-helpers.js |
| copyText | 422 | 4 | — | 0020-helpers.js |
| openUrl | 426 | 4 | — | 0020-helpers.js |
| manualLang | 440 | 1 | — | 0020-helpers.js |
| manualUrl | 441 | 1 | — | 0020-helpers.js |
| manualPdf | 442 | 1 | — | 0020-helpers.js |
| loadManual | 443 | 11 | — | 0020-helpers.js |
| openManualWeb | 455 | 4 | — | 0020-helpers.js |
| openManual | 460 | 13 | — | 0020-helpers.js |
| toolNorm | 475 | 1 | — | 0020-helpers.js |
| renderManual | 476 | 35 | — | 0020-helpers.js |
| manualGo | 511 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 569 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 624 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 971 | 1 | — | 0040-settings.js |
| clampText | 972 | 1 | — | 0040-settings.js |
| textFactor | 973 | 1 | — | 0040-settings.js |
| textScale | 974 | 1 | — | 0040-settings.js |
| histScale | 975 | 1 | — | 0040-settings.js |
| wrapMode | 983 | 1 | — | 0040-settings.js |
| wrapChars | 984 | 1 | — | 0040-settings.js |
| applyWrap | 985 | 5 | — | 0040-settings.js |
| applyTextSize | 994 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 1010 | 5 | refitT | 0040-settings.js |
| setTextFactor | 1017 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1093 | 4 | — | 0050-number-format.js |
| localeFormat | 1100 | 11 | — | 0050-number-format.js |
| groupLike | 1118 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1133 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1175 | 14 | — | 0050-number-format.js |
| isDigit | 1189 | 1 | — | 0050-number-format.js |
| dotInComma | 1191 | 1 | — | 0050-number-format.js |
| ungroupDots | 1197 | 5 | — | 0050-number-format.js |
| unApart | 1205 | 1 | — | 0050-number-format.js |
| toInternal | 1206 | 12 | — | 0050-number-format.js |
| basedPoint | 1219 | 1 | — | 0050-number-format.js |
| toDisplay | 1224 | 1 | — | 0050-number-format.js |
| answerDisplay | 1226 | 1 | — | 0050-number-format.js |
| withSigns | 1227 | 7 | — | 0050-number-format.js |
| displayed | 1234 | 8 | — | 0050-number-format.js |
| mathSource | 1259 | 13 | — | 0050-number-format.js |
| commaMath | 1273 | 17 | — | 0050-number-format.js |
| decSign | 1291 | 1 | — | 0050-number-format.js |
| digitSpaces | 1294 | 1 | — | 0050-number-format.js |
| barsProblem | 1298 | 5 | — | 0050-number-format.js |
| givenExpr | 1305 | 4 | — | 0050-number-format.js |
| formatProblem | 1310 | 41 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1364 | 8 | — | 0060-pro.js |
| proOffered | 1372 | 1 | — | 0060-pro.js |
| hasPro | 1373 | 1 | — | 0060-pro.js |
| proGate | 1444 | 6 | — | 0060-pro.js |
| maxPrecision | 1450 | 1 | — | 0060-pro.js |
| try3dLeft | 1460 | 4 | — | 0060-pro.js |
| can3d | 1464 | 1 | — | 0060-pro.js |
| may3d | 1466 | 1 | — | 0060-pro.js |
| open3dOk | 1468 | 6 | — | 0060-pro.js |
| startTry3d | 1474 | 6 | — | 0060-pro.js |
| endTry3d | 1481 | 7 | — | 0060-pro.js |
| showTry3d | 1488 | 1 | — | 0060-pro.js |
| trycadLeft | 1493 | 1 | — | 0060-pro.js |
| trycadMark | 1497 | 1 | — | 0060-pro.js |
| trycadWasOn | 1498 | 1 | — | 0060-pro.js |
| cadOk | 1499 | 12 | — | 0060-pro.js |
| endTrycad | 1511 | 6 | — | 0060-pro.js |
| left3d | 1519 | 6 | — | 0060-pro.js |
| reviewApi | 1549 | 4 | — | 0060-pro.js |
| reviewRec | 1553 | 1 | — | 0060-pro.js |
| installTime | 1561 | 6 | — | 0060-pro.js |
| reviewWhy | 1568 | 22 | — | 0060-pro.js |
| reviewMoment | 1591 | 6 | — | 0060-pro.js |
| askReview | 1597 | 6 | — | 0060-pro.js |
| reviewNote | 1603 | 1 | — | 0060-pro.js |
| noteUse | 1609 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1614 | 9 | — | 0060-pro.js |
| reviewDone | 1624 | 7 | — | 0060-pro.js |
| decimalsOnly | 1638 | 1 | — | 0060-pro.js |
| withFraction | 1640 | 1 | — | 0060-pro.js |
| optsFor | 1641 | 4 | — | 0060-pro.js |
| addNotes | 1648 | 4 | — | 0060-pro.js |
| exactBeside | 1655 | 4 | — | 0060-pro.js |
| plainerForms | 1659 | 19 | — | 0060-pro.js |
| engineOpts | 1678 | 7 | — | 0060-pro.js |
| timeLimit | 1710 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1728 | 14 | — | 0070-history.js |
| histLineCheck | 1770 | 16 | — | 0070-history.js |
| validAnsNo | 1786 | 1 | — | 0070-history.js |
| histNoOf | 1804 | 1 | — | 0070-history.js |
| numberLines | 1807 | 6 | histNo | 0070-history.js |
| ansSkip | 1822 | 1 | — | 0070-history.js |
| setAnsNos | 1831 | 4 | ansNos | 0070-history.js |
| ansOf | 1837 | 13 | — | 0070-history.js |
| ansFollowHistory | 1852 | 9 | — | 0070-history.js |
| ansOfNow | 1862 | 7 | — | 0070-history.js |
| keepAsAns | 1871 | 15 | — | 0070-history.js |
| ansAgain | 1886 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1909 | 6 | — | 0070-history.js |
| ansNowAt | 1916 | 6 | — | 0070-history.js |
| toAsk | 1937 | 1 | — | 0070-history.js |
| askUses | 1938 | 16 | — | 0070-history.js |
| saveHistoryNow | 1955 | 1 | — | 0070-history.js |
| trimHistory | 1958 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 2017 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 2023 | 1 | — | 0080-elements-1.js |
| histUser | 2024 | 1 | — | 0080-elements-1.js |
| pinHistHere | 2025 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2051 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2092 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2098 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2119 | 1 | — | 0080-elements-1.js |
| pinchApply | 2122 | 9 | — | 0080-elements-1.js |
| freezeLong | 2135 | 9 | — | 0080-elements-1.js |
| thawLong | 2144 | 1 | — | 0080-elements-1.js |
| bindPinch | 2145 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2255 | 1 | — | 0080-elements-1.js |
| backToDigits | 2294 | 1 | — | 0080-elements-1.js |
| makeKey | 2295 | 50 | — | 0080-elements-1.js |
| bindPress | 2348 | 25 | — | 0080-elements-1.js |
| openVarPop | 2376 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2389 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2395 | 1 | — | 0080-elements-1.js |
| symPage | 2399 | 23 | — | 0080-elements-1.js |
| symFindKey | 2424 | 1 | — | 0080-elements-1.js |
| openSymFind | 2425 | 14 | — | 0080-elements-1.js |
| symFields | 2441 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2459 | 42 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2507 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2530 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2531 | 12 | — | 0080-elements-1.js |
| setPage | 2543 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2556 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2569 | 9 | — | 0080-elements-1.js |
| progOn | 2589 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2590 | 4 | — | 0080-elements-1.js |
| progType | 2595 | 7 | — | 0080-elements-1.js |
| progInt | 2603 | 5 | — | 0080-elements-1.js |
| progParts | 2608 | 11 | — | 0080-elements-1.js |
| progBand | 2620 | 10 | progEl | 0080-elements-1.js |
| progSave | 2630 | 1 | — | 0080-elements-1.js |
| rpnClean | 2646 | 10 | — | 0080-elements-1.js |
| rpnItem | 2657 | 8 | — | 0080-elements-1.js |
| rpnLine | 2666 | 1 | — | 0080-elements-1.js |
| rpnFill | 2668 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2675 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2682 | 1 | — | 0080-elements-1.js |
| rpnSave | 2684 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2685 | 1 | — | 0080-elements-1.js |
| rpnKey | 2689 | 7 | — | 0080-elements-1.js |
| rpnArg | 2699 | 14 | — | 0080-elements-1.js |
| rpnWork | 2716 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2726 | 1 | — | 0080-elements-1.js |
| rpnTake | 2727 | 16 | — | 0080-elements-1.js |
| rpnOp | 2743 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2768 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2779 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2790 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2796 | 7 | — | 0080-elements-1.js |
| rpnShown | 2807 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2820 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2849 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2852 | 6 | — | 0080-elements-1.js |
| progRefresh | 2859 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2864 | 37 | — | 0080-elements-1.js |
| stepArrow | 2904 | 1 | — | 0080-elements-1.js |
| offersWords | 2916 | 6 | — | 0080-elements-1.js |
| setExpr | 2964 | 5 | — | 0080-elements-1.js |
| nfOpts | 2973 | 1 | — | 0080-elements-1.js |
| tgt | 2977 | 1 | — | 0080-elements-1.js |
| boxed | 2977 | 1 | — | 0080-elements-1.js |
| targetChanged | 2980 | 1 | — | 0080-elements-1.js |
| boxSelected | 2982 | 1 | — | 0080-elements-1.js |
| stepOver | 2984 | 1 | — | 0080-elements-1.js |
| insert | 2985 | 43 | — | 0080-elements-1.js |
| naturalNow | 3032 | 1 | — | 0080-elements-1.js |
| naturalKey | 3034 | 17 | — | 0080-elements-1.js |
| naturalMove | 3053 | 11 | — | 0080-elements-1.js |
| mlOn | 3072 | 1 | — | 0080-elements-1.js |
| mlSetup | 3082 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3113 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3115 | 1 | — | 0080-elements-1.js |
| mlFromField | 3119 | 23 | — | 0080-elements-1.js |
| mlPlain | 3142 | 5 | — | 0080-elements-1.js |
| mlChanged | 3149 | 9 | — | 0080-elements-1.js |
| mlText | 3158 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3159 | 2 | — | 0080-elements-1.js |
| mlWords | 3162 | 5 | — | 0080-elements-1.js |
| mlInsert | 3168 | 15 | — | 0080-elements-1.js |
| mlAction | 3184 | 8 | — | 0080-elements-1.js |
| action | 3192 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3283 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3397 | 14 | — | 0080-elements-1.js |
| autosize | 3411 | 22 | — | 0080-elements-1.js |
| wrapScroll | 3434 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3441 | 15 | — | 0080-elements-1.js |
| revealX | 3456 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3480 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3520 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3521 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3557 | 1 | — | 0086-key-modes.js |
| kmParen | 3559 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3565 | 5 | — | 0086-key-modes.js |
| kmBuild | 3570 | 12 | — | 0086-key-modes.js |
| firstModes | 3591 | 5 | — | 0086-key-modes.js |
| kmTitle | 3604 | 1 | — | 0086-key-modes.js |
| kmChoose | 3605 | 5 | — | 0086-key-modes.js |
| kmSet | 3610 | 5 | — | 0086-key-modes.js |
| kmSync | 3616 | 24 | — | 0086-key-modes.js |
| kmLeave | 3641 | 1 | — | 0086-key-modes.js |
| focusExpr | 3642 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3656 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3676 | 9 | — | 0090-elements-2.js |
| givenRead | 3692 | 61 | — | 0090-elements-2.js |
| stopped | 3754 | 1 | — | 0090-elements-2.js |
| partOnly | 3756 | 14 | — | 0090-elements-2.js |
| leftOver | 3771 | 4 | — | 0090-elements-2.js |
| normalizeField | 3778 | 7 | — | 0090-elements-2.js |
| draftNow | 3790 | 1 | — | 0090-elements-2.js |
| syncTyping | 3831 | 1 | — | 0090-elements-2.js |
| widthsNow | 3836 | 1 | — | 0090-elements-2.js |
| exprChanged | 3839 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3863 | 1 | — | 0090-elements-2.js |
| asRead | 3864 | 1 | — | 0090-elements-2.js |
| treeProblem | 3887 | 30 | — | 0090-elements-2.js |
| isOpen | 3918 | 1 | — | 0090-elements-2.js |
| updateMathView | 3922 | 33 | — | 0090-elements-2.js |
| sameAsNotation | 3956 | 9 | — | 0090-elements-2.js |
| mathMarks | 3968 | 9 | — | 0090-elements-2.js |
| naturalSource | 3983 | 8 | — | 0090-elements-2.js |
| revealAt | 3991 | 10 | — | 0090-elements-2.js |
| revealIn | 4002 | 5 | — | 0090-elements-2.js |
| inputNotes | 4053 | 72 | — | 0090-elements-2.js |
| withNotes | 4127 | 10 | — | 0090-elements-2.js |
| previewFor | 4139 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4164 | 9 | — | 0090-elements-2.js |
| previewRefs | 4176 | 9 | — | 0090-elements-2.js |
| stopPreview | 4187 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4188 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4227 | 17 | — | 0090-elements-2.js |
| resultOf | 4246 | 1 | — | 0090-elements-2.js |
| shownText | 4247 | 6 | — | 0090-elements-2.js |
| displayResult | 4253 | 7 | — | 0090-elements-2.js |
| typedAgain | 4264 | 5 | — | 0090-elements-2.js |
| copyResultText | 4269 | 5 | — | 0090-elements-2.js |
| latexOf | 4277 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4311 | 20 | — | 0090-elements-2.js |
| ungroupText | 4333 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4339 | 4 | — | 0090-elements-2.js |
| resultText | 4343 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4354 | 40 | — | 0090-elements-2.js |
| supText | 4407 | 1 | — | 0090-elements-2.js |
| topApprox | 4409 | 13 | — | 0090-elements-2.js |
| answerWords | 4425 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4433 | 1 | — | 0090-elements-2.js |
| solved | 4434 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4437 | 1 | — | 0090-elements-2.js |
| resultLines | 4447 | 7 | — | 0090-elements-2.js |
| hasUnits | 4455 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4463 | 7 | — | 0090-elements-2.js |
| numberNodes | 4473 | 41 | — | 0090-elements-2.js |
| plainInto | 4515 | 14 | — | 0090-elements-2.js |
| groupText | 4535 | 14 | — | 0090-elements-2.js |
| mathWords | 4553 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4617 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4648 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4685 | 13 | — | 0090-elements-2.js |
| showResult | 4699 | 9 | — | 0090-elements-2.js |
| nearFit | 4708 | 12 | — | 0090-elements-2.js |
| showOnly | 4720 | 20 | — | 0090-elements-2.js |
| showReply | 4740 | 1 | — | 0090-elements-2.js |
| fitLines | 4743 | 37 | — | 0090-elements-2.js |
| isMathWord | 4783 | 1 | — | 0090-elements-2.js |
| mathResult | 4786 | 5 | — | 0090-elements-2.js |
| isMisplaced | 5001 | 1 | — | 0090-elements-2.js |
| ignoredNote | 5002 | 6 | — | 0090-elements-2.js |
| argName | 5088 | 8 | — | 0090-elements-2.js |
| argNames | 5096 | 1 | — | 0090-elements-2.js |
| kindText | 5097 | 7 | — | 0090-elements-2.js |
| lineMessage | 5107 | 1 | — | 0090-elements-2.js |
| localMessage | 5108 | 1 | — | 0090-elements-2.js |
| engineMessage | 5109 | 16 | — | 0090-elements-2.js |
| sayable | 5133 | 1 | — | 0090-elements-2.js |
| POLE | 5134 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5135 | 1 | — | 0090-elements-2.js |
| typedCall | 5137 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5141 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5152 | 1 | — | 0100-giac-1.js |
| casKind | 5156 | 4 | — | 0100-giac-1.js |
| lateReply | 5160 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5162 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5175 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5176 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5186 | 7 | — | 0100-giac-1.js |
| casHint | 5194 | 13 | — | 0100-giac-1.js |
| casLoad | 5210 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5214 | 9 | — | 0100-giac-1.js |
| casFailText | 5225 | 1 | — | 0100-giac-1.js |
| casPlain | 5232 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5233 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5238 | 6 | — | 0100-giac-1.js |
| casChecks | 5247 | 1 | — | 0100-giac-1.js |
| casSame | 5248 | 1 | — | 0100-giac-1.js |
| casClose | 5248 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5249 | 1 | — | 0100-giac-1.js |
| casCheck | 5249 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5256 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5286 | 21 | — | 0100-giac-1.js |
| casAngled | 5312 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5318 | 16 | — | 0100-giac-1.js |
| casSigned | 5337 | 9 | — | 0100-giac-1.js |
| casTry | 5347 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5495 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5518 | 65 | — | 0100-giac-1.js |
| whyNone | 5584 | 6 | — | 0100-giac-1.js |
| topArgs | 5591 | 10 | — | 0100-giac-1.js |
| orderNote | 5603 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5606 | 1 | — | 0100-giac-1.js |
| engineForm | 5607 | 1 | — | 0100-giac-1.js |
| exactAgain | 5618 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5629 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5667 | 15 | — | 0100-giac-1.js |
| quantityName | 5682 | 1 | — | 0100-giac-1.js |
| dimText | 5684 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5696 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5706 | 11 | — | 0100-giac-1.js |
| targetOf | 5718 | 19 | — | 0100-giac-1.js |
| dimSum | 5738 | 1 | — | 0100-giac-1.js |
| powersOf | 5739 | 1 | — | 0100-giac-1.js |
| sourceOf | 5741 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5760 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5761 | 1 | — | 0100-giac-1.js |
| otherKind | 5762 | 1 | — | 0100-giac-1.js |
| nearKind | 5765 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5823 | 25 | — | 0100-giac-1.js |
| showPreview | 5856 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5866 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5867 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5868 | 39 | — | 0100-giac-1.js |
| inchHint | 5910 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5924 | 1 | — | 0100-giac-1.js |
| symbolNote | 5927 | 21 | — | 0100-giac-1.js |
| inNote | 5949 | 4 | — | 0100-giac-1.js |
| inchNote | 5953 | 10 | — | 0100-giac-1.js |
| cutMessage | 5964 | 6 | — | 0100-giac-1.js |
| STARTING | 5971 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5986 | 1 | — | 0100-giac-1.js |
| fieldStep | 5987 | 1 | — | 0100-giac-1.js |
| later | 5988 | 1 | — | 0100-giac-1.js |
| waits | 5989 | 1 | — | 0100-giac-1.js |
| commit | 6010 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 6029 | 5 | — | 0100-giac-1.js |
| unanswered | 6036 | 7 | — | 0100-giac-1.js |
| exactCame | 6046 | 3 | — | 0100-giac-1.js |
| commitWork | 6049 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6334 | 1 | — | 0100-giac-1.js |
| keptStale | 6335 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6339 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6343 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6354 | 11 | — | 0100-giac-1.js |
| keepLine | 6365 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6406 | 20 | — | 0100-giac-1.js |
| releaseKept | 6428 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6461 | 1 | — | 0100-giac-1.js |
| keptCut | 6468 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6519 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6544 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6577 | 16 | — | 0100-giac-1.js |
| definitionKept | 6595 | 23 | — | 0100-giac-1.js |
| definitionMade | 6618 | 11 | — | 0100-giac-1.js |
| setInput | 6629 | 13 | — | 0100-giac-1.js |
| hasAns | 6648 | 1 | — | 0110-giac-2.js |
| ansResolved | 6649 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6670 | 7 | — | 0110-giac-2.js |
| announce | 6702 | 7 | — | 0110-giac-2.js |
| formBoxes | 6732 | 1 | — | 0110-giac-2.js |
| cfRow | 6734 | 1 | — | 0110-giac-2.js |
| cfCol | 6735 | 1 | — | 0110-giac-2.js |
| cfOp | 6736 | 1 | — | 0110-giac-2.js |
| cfBig | 6737 | 1 | — | 0110-giac-2.js |
| cfT | 6738 | 1 | — | 0110-giac-2.js |
| cfLbl | 6739 | 1 | — | 0110-giac-2.js |
| textWidth | 6839 | 1 | — | 0110-giac-2.js |
| cfTeX | 6841 | 1 | — | 0110-giac-2.js |
| renderTeX | 6842 | 4 | — | 0110-giac-2.js |
| scanBox | 6850 | 11 | — | 0110-giac-2.js |
| boxText | 6862 | 5 | — | 0110-giac-2.js |
| asUnknown | 6870 | 5 | — | 0110-giac-2.js |
| formUnknown | 6878 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6880 | 9 | — | 0110-giac-2.js |
| formVar | 6890 | 5 | — | 0110-giac-2.js |
| formValue | 6895 | 10 | — | 0110-giac-2.js |
| eqNames | 6906 | 4 | — | 0110-giac-2.js |
| countEq | 6910 | 1 | — | 0110-giac-2.js |
| formProblems | 6912 | 36 | — | 0110-giac-2.js |
| formMissing | 6949 | 9 | — | 0110-giac-2.js |
| openForm | 6959 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7082 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7144 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7168 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7218 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7222 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7257 | 7 | — | 0110-giac-2.js |
| showCellPos | 7264 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7269 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7298 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7308 | 1 | — | 0110-giac-2.js |
| buildEquations | 7309 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7343 | 2 | — | 0110-giac-2.js |
| removeEquation | 7345 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7356 | 6 | — | 0110-giac-2.js |
| eqSide | 7363 | 5 | — | 0110-giac-2.js |
| solveExpr | 7368 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7382 | 4 | — | 0110-giac-2.js |
| closeForm | 7386 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7398 | 4 | — | 0110-giac-2.js |
| focusBox | 7405 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7414 | 11 | — | 0110-giac-2.js |
| formEnter | 7428 | 17 | — | 0110-giac-2.js |
| formChanged | 7445 | 68 | — | 0110-giac-2.js |
| revealResult | 7517 | 14 | — | 0110-giac-2.js |
| formInsert | 7532 | 16 | — | 0110-giac-2.js |
| formCalculate | 7548 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7581 | 8 | — | 0110-giac-2.js |
| formRestore | 7589 | 8 | — | 0110-giac-2.js |
| formRemember | 7598 | 19 | — | 0110-giac-2.js |
| keepDraft | 7620 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7625 | 5 | — | 0110-giac-2.js |
| formStep | 7631 | 14 | — | 0110-giac-2.js |
| formClear | 7645 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7656 | 23 | — | 0110-giac-2.js |
| matrixCells | 7680 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7690 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7703 | 8 | — | 0110-giac-2.js |
| tableIn | 7720 | 19 | — | 0110-giac-2.js |
| splitRow | 7739 | 1 | — | 0110-giac-2.js |
| pasteValue | 7756 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7764 | 10 | — | 0110-giac-2.js |
| pastedValues | 7775 | 7 | — | 0110-giac-2.js |
| pastedCells | 7783 | 8 | — | 0110-giac-2.js |
| pasteText | 7793 | 6 | — | 0110-giac-2.js |
| clipApi | 7802 | 1 | — | 0110-giac-2.js |
| clipShow | 7805 | 4 | — | 0110-giac-2.js |
| clipLook | 7809 | 8 | — | 0110-giac-2.js |
| clipPaste | 7817 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7830 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7899 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7908 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7937 | 27 | — | 0110-giac-2.js |
| parseBlock | 7965 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7979 | 21 | — | 0110-giac-2.js |
| formPaste | 8000 | 28 | — | 0110-giac-2.js |
| splitTop | 8030 | 11 | — | 0110-giac-2.js |
| formFromExpr | 8041 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8084 | 9 | — | 0110-giac-2.js |
| hasX | 8099 | 1 | — | 0110-giac-2.js |
| r6 | 8100 | 1 | — | 0110-giac-2.js |
| eqVars | 8101 | 4 | — | 0110-giac-2.js |
| formGraphable | 8105 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8125 | 12 | — | 0110-giac-2.js |
| around | 8137 | 1 | — | 0110-giac-2.js |
| pairText | 8139 | 1 | — | 0110-giac-2.js |
| formGraph | 8140 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8224 | 11 | — | 0120-giac-3.js |
| plotSystem | 8236 | 15 | — | 0120-giac-3.js |
| matrixRows | 8262 | 15 | — | 0120-giac-3.js |
| graphRoute | 8277 | 39 | — | 0120-giac-3.js |
| graphOf | 8316 | 23 | — | 0120-giac-3.js |
| graphLabel | 8340 | 2 | — | 0120-giac-3.js |
| plottable | 8347 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8359 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8376 | 8 | — | 0120-giac-3.js |
| updateNextBox | 8386 | 1 | — | 0120-giac-3.js |
| beforeClose | 8388 | 4 | — | 0120-giac-3.js |
| selectBox | 8394 | 17 | — | 0120-giac-3.js |
| firstPart | 8413 | 1 | — | 0120-giac-3.js |
| referenceParts | 8427 | 1 | — | 0120-giac-3.js |
| referenceText | 8428 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8429 | 1 | — | 0120-giac-3.js |
| lineRefs | 8431 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8432 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8459 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8481 | 1 | — | 0120-giac-3.js |
| asValue | 8484 | 1 | — | 0120-giac-3.js |
| refsPut | 8486 | 23 | — | 0120-giac-3.js |
| putAns | 8515 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8526 | 1 | — | 0120-giac-3.js |
| isOwnName | 8537 | 1 | — | 0120-giac-3.js |
| ansApart | 8538 | 1 | — | 0120-giac-3.js |
| ansFixed | 8539 | 12 | — | 0120-giac-3.js |
| ansNot | 8551 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8566 | 1 | — | 0120-giac-3.js |
| hasConstant | 8599 | 4 | — | 0120-giac-3.js |
| madeFunction | 8604 | 1 | — | 0120-giac-3.js |
| rowValue | 8606 | 10 | — | 0120-giac-3.js |
| wrapValue | 8621 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8624 | 7 | — | 0120-giac-3.js |
| roundHowText | 8632 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8638 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8644 | 1 | — | 0120-giac-3.js |
| sureZeros | 8649 | 6 | — | 0120-giac-3.js |
| endsOf | 8656 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8660 | 1 | — | 0120-giac-3.js |
| farFrom | 8662 | 8 | — | 0120-giac-3.js |
| halfUlp | 8671 | 1 | — | 0120-giac-3.js |
| keptValue | 8679 | 11 | — | 0120-giac-3.js |
| applyUnc | 8692 | 1 | — | 0120-giac-3.js |
| settlePM | 8697 | 1 | — | 0120-giac-3.js |
| settleUnc | 8702 | 24 | — | 0120-giac-3.js |
| pmRight | 8743 | 1 | — | 0120-giac-3.js |
| lossKind | 8744 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8759 | 1 | — | 0120-giac-3.js |
| lossFound | 8763 | 18 | — | 0120-giac-3.js |
| settleLoss | 8783 | 35 | — | 0120-giac-3.js |
| lossPreview | 8820 | 6 | — | 0120-giac-3.js |
| decParts | 8828 | 1 | — | 0120-giac-3.js |
| sigDigits | 8830 | 1 | — | 0120-giac-3.js |
| roundSig | 8832 | 1 | — | 0120-giac-3.js |
| decAgree | 8834 | 1 | — | 0120-giac-3.js |
| curPrecision | 8836 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8840 | 1 | — | 0120-giac-3.js |
| ansBack | 8856 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8873 | 1 | — | 0120-giac-3.js |
| bigGet | 8879 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8882 | 1 | — | 0120-giac-3.js |
| bigTried | 8883 | 1 | — | 0120-giac-3.js |
| hpGet | 8884 | 1 | — | 0120-giac-3.js |
| selUnc | 8888 | 5 | — | 0120-giac-3.js |
| lineUsable | 8894 | 1 | — | 0120-giac-3.js |
| refApprox | 8896 | 7 | — | 0120-giac-3.js |
| refineRefs | 8907 | 36 | — | 0120-giac-3.js |
| askExact | 8953 | 8 | — | 0120-giac-3.js |
| askValue | 8961 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8977 | 23 | — | 0120-giac-3.js |
| knowSure | 9002 | 26 | — | 0120-giac-3.js |
| sureRefs | 9029 | 6 | — | 0120-giac-3.js |
| lineAgain | 9040 | 1 | — | 0120-giac-3.js |
| ungrouped | 9041 | 1 | — | 0120-giac-3.js |
| bigExact | 9042 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9083 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9095 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9101 | 4 | — | 0120-giac-3.js |
| insertResult | 9106 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9144 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9153 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9155 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9161 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9162 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9170 | 1 | — | 0120-giac-3.js |
| renderHistory | 9178 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9217 | 6 | — | 0120-giac-3.js |
| drawOlder | 9223 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9240 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9244 | 12 | — | 0120-giac-3.js |
| seenExpr | 9257 | 1 | — | 0120-giac-3.js |
| historyItem | 9259 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9324 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9350 | 16 | — | 0120-giac-3.js |
| oneItems | 9373 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9374 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9375 | 11 | — | 0120-giac-3.js |
| oneLines | 9386 | 19 | — | 0120-giac-3.js |
| edgeFade | 9407 | 6 | — | 0120-giac-3.js |
| fadeSel | 9418 | 1 | — | 0120-giac-3.js |
| fadesIn | 9419 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9432 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9445 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9479 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9501 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9502 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9510 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9545 | 1 | — | 0120-giac-3.js |
| historyMenu | 9546 | 93 | — | 0120-giac-3.js |
| functionOfX | 9641 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9650 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9665 | 59 | — | 0130-next-steps-and-details-1.js |
| percentStep | 9724 | 5 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9731 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9741 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9753 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9768 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9773 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9786 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9788 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9801 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9804 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9825 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9831 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9832 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9839 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9869 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9870 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9874 | 19 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9893 | 110 | — | 0130-next-steps-and-details-1.js |
| detailRows | 10012 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 10060 | 190 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10250 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10315 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10350 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10371 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11485 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11499 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11502 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11508 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11509 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11526 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11530 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11531 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11543 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11553 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11615 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11655 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11788 | 7 | — | 0140-next-steps-and-details-2.js |
| leftMore | 11804 | 1 | — | 0145-sideways-mark.js |
| rightMore | 11804 | 1 | — | 0145-sideways-mark.js |
| sideDraw | 11805 | 49 | — | 0145-sideways-mark.js |
| sideSoon | 11854 | 1 | — | 0145-sideways-mark.js |
| sideFind | 11857 | 15 | — | 0145-sideways-mark.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11910 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11917 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11918 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11930 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11931 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11932 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11933 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11939 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11968 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11975 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11987 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11996 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 12012 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 12066 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 12107 | 7 | — | 0150-a-line-of-the.js |
| caretX | 12116 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 12125 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 12134 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 12144 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12160 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12168 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12174 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12190 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12194 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12206 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12207 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12209 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12212 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12218 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12234 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12235 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12237 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12244 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12265 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12276 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12287 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12310 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12320 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12330 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12337 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12345 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12346 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12395 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12399 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12411 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12465 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12477 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12495 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12496 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12497 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12497 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12497 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12501 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12512 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12513 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12519 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12536 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12543 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12554 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12562 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12590 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12592 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12606 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12621 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12654 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12668 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12675 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12676 | 13 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12694 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12699 | 162 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12862 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12873 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12891 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12900 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12921 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12927 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12948 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12954 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12964 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12979 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 13012 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 13017 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 13056 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 13084 | 4 | — | 0150-a-line-of-the.js |
| layers | 13088 | 18 | — | 0150-a-line-of-the.js |
| panel | 13108 | 40 | — | 0150-a-line-of-the.js |
| pinAnswer | 13154 | 73 | — | 0150-a-line-of-the.js |
| fitTitle | 13230 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13261 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13278 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13329 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13359 | 21 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13387 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13392 | 14 | — | 0160-examples.js |
| runStarter | 13406 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13416 | 1 | — | 0160-examples.js |
| useExample | 13558 | 4 | — | 0160-examples.js |
| openExamples | 13562 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13598 | 8 | — | 0170-catalogs.js |
| readCatalog | 13621 | 37 | — | 0170-catalogs.js |
| addPrefixed | 13691 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13699 | 7 | — | 0170-catalogs.js |
| catName | 13747 | 1 | — | 0170-catalogs.js |
| openCatalog | 13917 | 67 | — | 0170-catalogs.js |
| localName | 13989 | 8 | — | 0170-catalogs.js |
| catalogRow | 13997 | 41 | — | 0170-catalogs.js |
| syntaxArgs | 14039 | 6 | — | 0170-catalogs.js |
| argSep | 14047 | 1 | — | 0170-catalogs.js |
| syntaxText | 14048 | 9 | — | 0170-catalogs.js |
| functionTemplate | 14059 | 4 | — | 0170-catalogs.js |
| useItem | 14063 | 5 | — | 0170-catalogs.js |
| unitText | 14106 | 5 | — | 0170-catalogs.js |
| loadSugData | 14111 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 14118 | 26 | sugData | 0170-catalogs.js |
| sugContext | 14146 | 16 | — | 0170-catalogs.js |
| lookupUnit | 14162 | 15 | — | 0170-catalogs.js |
| unitsIn | 14179 | 14 | — | 0170-catalogs.js |
| unitNote | 14193 | 1 | — | 0170-catalogs.js |
| conversionChips | 14256 | 13 | — | 0170-catalogs.js |
| nameChips | 14271 | 40 | — | 0170-catalogs.js |
| ownChips | 14312 | 7 | — | 0170-catalogs.js |
| unitCategory | 14320 | 4 | — | 0170-catalogs.js |
| showSuggest | 14324 | 11 | — | 0170-catalogs.js |
| applySuggest | 14336 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14362 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14404 | 62 | — | 0170-catalogs.js |
| argContext | 14472 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14490 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14527 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14561 | 1 | — | 0180-plot.js |
| topParts | 14563 | 12 | — | 0180-plot.js |
| topEquals | 14576 | 9 | — | 0180-plot.js |
| polarText | 14586 | 1 | — | 0180-plot.js |
| lineItems | 14588 | 28 | — | 0180-plot.js |
| equal2dKey | 14620 | 1 | — | 0180-plot.js |
| equal2dFor | 14621 | 9 | — | 0180-plot.js |
| plotItems | 14630 | 7 | — | 0180-plot.js |
| itemDefines | 14640 | 1 | — | 0180-plot.js |
| boxKind | 14655 | 1 | — | 0180-plot.js |
| tRange | 14657 | 1 | — | 0180-plot.js |
| sampleCurve | 14659 | 28 | — | 0180-plot.js |
| marchCells | 14689 | 48 | — | 0180-plot.js |
| gridAxis | 14737 | 1 | — | 0180-plot.js |
| computeImplicit | 14739 | 50 | — | 0180-plot.js |
| implicitWindow | 14790 | 8 | — | 0180-plot.js |
| shownExpr | 14801 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14813 | 1 | — | 0190-sliders.js |
| fkLetters | 14816 | 4 | — | 0190-sliders.js |
| sliderLetters | 14820 | 10 | — | 0190-sliders.js |
| withSliders | 14831 | 4 | — | 0190-sliders.js |
| sliderOf | 14838 | 9 | — | 0190-sliders.js |
| sliderSet | 14847 | 5 | — | 0190-sliders.js |
| sliderValues | 14852 | 5 | — | 0190-sliders.js |
| sliderShown | 14857 | 1 | — | 0190-sliders.js |
| sliderBox | 14860 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14988 | 22 | — | 0190-sliders.js |
| sliderGif | 15012 | 39 | — | 0190-sliders.js |
| frameWithBand | 15052 | 12 | — | 0190-sliders.js |
| closedCurve | 15066 | 6 | — | 0190-sliders.js |
| selfCrossings | 15078 | 35 | — | 0190-sliders.js |
| crossesItself | 15113 | 40 | — | 0190-sliders.js |
| polarCover | 15162 | 42 | — | 0190-sliders.js |
| overlapShare | 15204 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15244 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15275 | 1 | — | 0190-sliders.js |
| curveValue | 15276 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15297 | 23 | — | 0190-sliders.js |
| computeCurves | 15320 | 12 | — | 0190-sliders.js |
| curvesBox | 15333 | 8 | — | 0190-sliders.js |
| drawCurves | 15341 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15361 | 10 | — | 0190-sliders.js |
| openPlot | 15371 | 213 | — | 0190-sliders.js |
| openPlotWith | 15592 | 30 | — | 0190-sliders.js |
| askEngine | 15627 | 4 | — | 0190-sliders.js |
| askNumber | 15636 | 4 | — | 0190-sliders.js |
| askText | 15642 | 1 | — | 0190-sliders.js |
| withoutC | 15646 | 8 | — | 0190-sliders.js |
| applyPending | 15655 | 45 | — | 0190-sliders.js |
| compute | 15714 | 100 | — | 0190-sliders.js |
| autoView | 15814 | 58 | — | 0190-sliders.js |
| ctlRoom | 15873 | 4 | — | 0190-sliders.js |
| withoutRoom | 15878 | 5 | — | 0190-sliders.js |
| gifRoom | 15884 | 5 | — | 0190-sliders.js |
| niceStep | 15889 | 6 | — | 0190-sliders.js |
| fmt | 15896 | 7 | — | 0190-sliders.js |
| gridValues | 15905 | 8 | — | 0190-sliders.js |
| viewOk | 15914 | 4 | — | 0190-sliders.js |
| draw | 15918 | 108 | — | 0190-sliders.js |
| gripX | 16028 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 16029 | 28 | — | 0190-sliders.js |
| shortValue | 16059 | 10 | — | 0190-sliders.js |
| zoom | 16069 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 16100 | 134 | — | 0190-sliders.js |
| showPoint | 16234 | 22 | — | 0190-sliders.js |
| setItems | 16257 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16289 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16337 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16338 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16343 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16362 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16366 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16367 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16382 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16411 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16425 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16450 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16513 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16518 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16519 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16521 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16525 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16537 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16551 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16557 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16566 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16592 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16610 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16634 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16646 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16655 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16658 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16660 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16668 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16688 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16711 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16719 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16721 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16735 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16761 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16763 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16769 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16791 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16793 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16813 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16836 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16842 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16850 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16872 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16903 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16909 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16919 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16951 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16971 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16973 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16983 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 17001 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 17009 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 17018 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 17048 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 17060 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 17073 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 17075 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 17080 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 17086 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 17087 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 17089 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 17090 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 17097 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 17107 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 17115 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 17167 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 17188 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 17193 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17201 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17216 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17248 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17317 | 65 | — | 0230-area.js |
| syncAreaBox | 17383 | 8 | — | 0230-area.js |
| setAreaOpen | 17393 | 11 | — | 0230-area.js |
| revToggled | 17406 | 11 | — | 0230-area.js |
| revFailed | 17425 | 6 | — | 0230-area.js |
| revLit | 17431 | 1 | — | 0230-area.js |
| revTo3d | 17432 | 25 | — | 0230-area.js |
| revHint | 17459 | 13 | — | 0230-area.js |
| revReady | 17474 | 7 | — | 0230-area.js |
| buildShapes | 17485 | 27 | — | 0230-area.js |
| buildShapes2d | 17512 | 1 | — | 0230-area.js |
| drawShape2d | 17515 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17527 | 23 | — | 0230-area.js |
| areaG | 17550 | 1 | — | 0230-area.js |
| areaTyped | 17554 | 1 | — | 0230-area.js |
| areaPairChanged | 17555 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17627 | 16 | — | 0230-area.js |
| findCrossings | 17647 | 52 | — | 0230-area.js |
| crossingsOver | 17702 | 12 | — | 0230-area.js |
| placeDigits | 17717 | 1 | — | 0230-area.js |
| short | 17718 | 1 | — | 0230-area.js |
| splitRoots | 17720 | 8 | — | 0230-area.js |
| computeArea | 17731 | 12 | — | 0230-area.js |
| areaNotDrawn | 17744 | 10 | — | 0230-area.js |
| areaKey | 17755 | 4 | — | 0230-area.js |
| showAreaMode | 17759 | 7 | — | 0230-area.js |
| setAreaMode | 17766 | 11 | — | 0230-area.js |
| revealArea | 17778 | 9 | — | 0230-area.js |
| computeAreaOnly | 17788 | 95 | — | 0230-area.js |
| seriesY | 17885 | 11 | — | 0230-area.js |
| drawArea | 17896 | 88 | — | 0230-area.js |
| fmtK | 17985 | 5 | — | 0230-area.js |
| revState | 17991 | 4 | — | 0230-area.js |
| revUndoable | 17995 | 12 | — | 0230-area.js |
| revRestore | 18007 | 7 | — | 0230-area.js |
| revOpen | 18015 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 18034 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 18035 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 18037 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 18042 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 18054 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 18057 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 18070 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 18085 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 18134 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 18141 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 18148 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 18159 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 18182 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18203 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18217 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18227 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18231 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18286 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18288 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18434 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18461 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18552 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18698 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18730 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18743 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18759 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18760 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18762 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18774 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18787 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18794 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18798 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18809 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 19015 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 19032 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 19198 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19216 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19219 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19243 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19263 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19270 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19295 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19308 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19374 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19487 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19522 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19535 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19565 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19587 | 1 | — | 0260-volume.js |
| shapeTo3d | 19589 | 7 | — | 0260-volume.js |
| buildVolume3d | 19596 | 147 | — | 0260-volume.js |
| volumeAuto | 19745 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19757 | 7 | — | 0260-volume.js |
| drawSphere | 19766 | 26 | — | 0260-volume.js |
| clearVolume | 19793 | 8 | — | 0260-volume.js |
| setVolumeShade | 19803 | 15 | — | 0260-volume.js |
| solidNow | 19826 | 7 | — | 0260-volume.js |
| showSolidValues | 19833 | 17 | — | 0260-volume.js |
| solidRefresh | 19851 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19856 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19863 | 30 | — | 0260-volume.js |
| volumeSetup | 19894 | 10 | — | 0260-volume.js |
| realRegion | 19914 | 10 | — | 0260-volume.js |
| findRealRegion | 19924 | 58 | — | 0260-volume.js |
| signChanges | 19983 | 9 | — | 0260-volume.js |
| polar | 19992 | 1 | — | 0260-volume.js |
| regionExpr | 19995 | 6 | — | 0260-volume.js |
| regionNumeric | 20003 | 10 | — | 0260-volume.js |
| regionDigits | 20014 | 1 | — | 0260-volume.js |
| regionExact | 20020 | 1 | — | 0260-volume.js |
| regionIntegral | 20023 | 8 | — | 0260-volume.js |
| aboutValue | 20032 | 1 | — | 0260-volume.js |
| computeVolume | 20035 | 32 | — | 0260-volume.js |
| encOffer | 20070 | 9 | — | 0260-volume.js |
| computeSurface | 20081 | 71 | — | 0260-volume.js |
| encD | 20175 | 1 | — | 0260-volume.js |
| encGrid | 20177 | 5 | — | 0260-volume.js |
| encParts | 20183 | 22 | — | 0260-volume.js |
| encEdge | 20207 | 14 | — | 0260-volume.js |
| nearSimples | 20222 | 12 | — | 0260-volume.js |
| nearSimple | 20234 | 1 | — | 0260-volume.js |
| shiftSq | 20236 | 1 | — | 0260-volume.js |
| encValues | 20238 | 1 | — | 0260-volume.js |
| encRound | 20240 | 39 | — | 0260-volume.js |
| encRect | 20281 | 33 | — | 0260-volume.js |
| encSum | 20316 | 28 | — | 0260-volume.js |
| encNumeric | 20346 | 6 | — | 0260-volume.js |
| encText | 20353 | 12 | — | 0260-volume.js |
| encExpr | 20367 | 13 | — | 0260-volume.js |
| encIntegral | 20382 | 20 | — | 0260-volume.js |
| encRegion | 20405 | 34 | — | 0260-volume.js |
| computeEnclosed | 20440 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20530 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20531 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20544 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20556 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20577 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20579 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20679 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20752 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20769 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20769 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20771 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20779 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20794 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20802 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20808 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20843 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20853 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20865 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20949 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20955 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20964 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 21043 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 21045 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 21054 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 21079 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 21110 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 21176 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 21196 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21209 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21220 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21221 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21227 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21285 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21286 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21286 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21287 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21288 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21289 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21290 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21327 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21341 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21342 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21348 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21372 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21381 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21416 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21423 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21426 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21433 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21451 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21458 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21486 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21492 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21493 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21683 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21696 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21746 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21754 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21770 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21804 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21822 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21823 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21830 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21836 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21848 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21853 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21868 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21887 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21908 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21958 | 10 | — | 0290-3d-plot-1.js |
| labText | 21969 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21972 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21973 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21984 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21999 | 4 | — | 0290-3d-plot-1.js |
| startFill | 22004 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 22023 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 22038 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 22067 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 22069 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 22071 | 1 | — | 0290-3d-plot-1.js |
| digits | 22073 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 22083 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 22087 | 5 | — | 0290-3d-plot-1.js |
| digRound | 22094 | 29 | — | 0290-3d-plot-1.js |
| digText | 22124 | 8 | — | 0290-3d-plot-1.js |
| digPic | 22133 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 22135 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 22137 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 22141 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 22153 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22233 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22242 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22258 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22265 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22440 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22467 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22496 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22517 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22529 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22542 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22555 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22613 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22616 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22645 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22723 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22754 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22795 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22840 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22847 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22853 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22862 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22867 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22873 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22874 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22875 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22879 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22880 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22881 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22889 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22941 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22965 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 23022 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 23052 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 23085 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 23109 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 23116 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 23175 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 23182 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23393 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23412 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23455 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23458 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23459 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23461 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23465 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23471 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23586 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23635 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23655 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23790 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23803 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23860 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23981 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 24146 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 24189 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24390 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24411 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24413 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24424 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24443 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24474 | 1 | — | 0310-3d-plot-3.js |
| pp | 24476 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24479 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24486 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24496 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24503 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24541 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24581 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24589 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24596 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24626 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24628 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24635 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24652 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24666 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24741 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24856 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24926 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24955 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 25008 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 25033 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 25092 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 25104 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25356 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25360 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 26149 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 26162 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 26183 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26214 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26434 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26435 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26437 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26446 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26447 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26451 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26459 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26460 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26466 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26477 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26478 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26491 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26524 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26538 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26558 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26580 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26603 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26623 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26640 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26645 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26651 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26665 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26666 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26691 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26717 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26731 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26756 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26766 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26776 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26803 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27350 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27356 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27360 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27361 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27362 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27368 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27387 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27445 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27449 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27455 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27463 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27476 | 211 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27690 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27747 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27750 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27753 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27754 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27755 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27781 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27788 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27800 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27809 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27829 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27852 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27858 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27862 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27881 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27919 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27963 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27997 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27999 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 28000 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 28006 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 28008 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 28020 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 28033 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 28045 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 28056 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 28075 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 28088 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 28110 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 28117 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 28129 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 28134 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 28179 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 28207 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28222 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28270 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28518 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28543 | 14 | — | 0380-user-definitions.js |
| noteNames | 28558 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28577 | 8 | — | 0380-user-definitions.js |
| noArgument | 28586 | 1 | — | 0380-user-definitions.js |
| savedForm | 28588 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28593 | 30 | — | 0380-user-definitions.js |
| renameDef | 28627 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28638 | 5 | — | 0380-user-definitions.js |
| defsNow | 28694 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28700 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28716 | 1 | — | 0380-user-definitions.js |
| openDefs | 28717 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28872 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28880 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28899 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28934 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28945 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28946 | 5 | — | 0400-history-search-selection.js |
| againFor | 28954 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28961 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28968 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28978 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28982 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 29030 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 29042 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 29063 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 29075 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 29088 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 29101 | 1 | — | 0400-history-search-selection.js |
| selParts | 29105 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 29114 | 48 | — | 0400-history-search-selection.js |
| selKey | 29167 | 1 | — | 0400-history-search-selection.js |
| selJudge | 29168 | 27 | — | 0400-history-search-selection.js |
| selUnitsWhy | 29196 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 29225 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 29233 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29262 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29269 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29283 | 15 | — | 0400-history-search-selection.js |
| putSum | 29299 | 37 | — | 0400-history-search-selection.js |
| selMore | 29336 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29374 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29379 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29391 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29392 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29408 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29417 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29455 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29469 | 7 | — | 0410-memory-keys.js |
| showMemory | 29476 | 12 | — | 0410-memory-keys.js |
| memOp | 29494 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29514 | 1 | — | 0410-memory-keys.js |
| memRecall | 29523 | 3 | — | 0410-memory-keys.js |
| memAdd | 29528 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_26 | 29603 | 11 | — | 0420-what-is-new.js |
| NEWS_251 | 29614 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29619 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29634 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29652 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29667 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29684 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29689 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29706 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29716 | 5 | — | 0420-what-is-new.js |
| CARDS | 29723 | 11 | — | 0420-what-is-new.js |
| tryTextbook | 29735 | 5 | — | 0420-what-is-new.js |
| closeNews | 29742 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29743 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29787 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29810 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29811 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29814 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29825 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29827 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29855 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29861 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29869 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29874 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29884 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29934 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29936 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29952 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29962 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29972 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29980 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29982 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 30003 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 30025 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 30043 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 30052 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 30069 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 30072 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 30078 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 30087 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 30097 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 30108 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 30133 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 30137 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 30144 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 30165 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 30166 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 30180 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 30186 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 30192 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 30207 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30311 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30318 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30346 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30352 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30361 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30368 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30375 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30381 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30386 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30391 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30392 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30393 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30402 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30407 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30418 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30425 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30449 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30452 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30466 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30467 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30476 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30507 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30517 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30522 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30525 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30528 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30532 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30543 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30562 | 259 | — | 0440-everyday-calculations.js |
| showTable | 30823 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30840 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30842 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30850 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30854 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30861 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30870 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30877 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30884 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30907 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30908 | 1 | — | 0440-everyday-calculations.js |
| kindOfRead | 30914 | 4 | — | 0440-everyday-calculations.js |
| unitButtons | 30918 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30930 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30944 | 63 | — | 0440-everyday-calculations.js |
| openPercentTool | 31008 | 29 | — | 0440-everyday-calculations.js |
| PIECE | 31041 | 1 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 31042 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 31131 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 31148 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 31153 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 31159 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 31197 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 31199 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 31201 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 31204 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 31211 | 1 | — | 0440-everyday-calculations.js |
| grown | 31214 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 31219 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31333 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31335 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31375 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31382 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31384 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31385 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31387 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31387 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31389 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31391 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31394 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31398 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31398 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31400 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31401 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31402 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31404 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31406 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31419 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31423 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31424 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31428 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31488 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31496 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31503 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31518 | 88 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31607 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31706 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31780 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31831 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31908 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31952 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31962 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 32024 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 32031 | 1 | — | 0445-everyday-calculations-2.js |
| noYear | 32036 | 4 | — | 0445-everyday-calculations-2.js |
| readAs | 32041 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 32042 | 21 | — | 0445-everyday-calculations-2.js |
| dayNum | 32063 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 32064 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 32065 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 32067 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 32070 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 32071 | 46 | — | 0445-everyday-calculations-2.js |
| parseHM | 32118 | 18 | — | 0445-everyday-calculations-2.js |
| hmText | 32136 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 32140 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 32146 | 6 | — | 0445-everyday-calculations-2.js |
| bareMin | 32154 | 1 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 32155 | 39 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 32203 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 32219 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 32221 | 5 | — | 0460-statistics-1.js |
| statNum | 32227 | 12 | — | 0460-statistics-1.js |
| statNumAll | 32242 | 5 | — | 0460-statistics-1.js |
| statVal | 32251 | 4 | — | 0460-statistics-1.js |
| statPlain | 32263 | 3 | — | 0460-statistics-1.js |
| statTextTo | 32274 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 32286 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 32298 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 32311 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 32318 | 4 | — | 0460-statistics-1.js |
| statMedian | 32328 | 1 | — | 0460-statistics-1.js |
| statSum | 32332 | 5 | — | 0460-statistics-1.js |
| statDevs | 32339 | 4 | — | 0460-statistics-1.js |
| statOne | 32344 | 17 | — | 0460-statistics-1.js |
| allSame | 32364 | 1 | — | 0460-statistics-1.js |
| statLine | 32367 | 17 | — | 0460-statistics-1.js |
| statR2 | 32387 | 9 | — | 0460-statistics-1.js |
| statModels | 32397 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32522 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32536 | 1 | — | 0460-statistics-1.js |
| notePut | 32537 | 1 | — | 0460-statistics-1.js |
| noteSum | 32538 | 1 | — | 0460-statistics-1.js |
| cellPut | 32541 | 1 | — | 0460-statistics-1.js |
| cellSum | 32542 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32543 | 21 | — | 0460-statistics-1.js |
| slipKey | 32592 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32594 | 155 | — | 0460-statistics-1.js |
| importDecode | 32766 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32784 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32805 | 7 | — | 0460-statistics-1.js |
| importParse | 32813 | 33 | — | 0460-statistics-1.js |
| importFailText | 32846 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32860 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32875 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32951 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32975 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32981 | 2 | — | 0460-statistics-1.js |
| noteWord | 32985 | 1 | — | 0460-statistics-1.js |
| noteUses | 32987 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 33001 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33714 | 9 | — | 0470-statistics-2.js |
| DISTS | 33724 | 7 | — | 0470-statistics-2.js |
| distCheck | 33733 | 7 | — | 0470-statistics-2.js |
| distPdf | 33741 | 14 | — | 0470-statistics-2.js |
| distMoments | 33776 | 7 | — | 0470-statistics-2.js |
| distRange | 33783 | 8 | — | 0470-statistics-2.js |
| distExpr | 33797 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33812 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33832 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33875 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33903 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33919 | 8 | — | 0470-statistics-2.js |
| tickNum | 33927 | 1 | — | 0470-statistics-2.js |
| binStep | 33931 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33942 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33944 | 1 | — | 0470-statistics-2.js |
| statsNow | 33950 | 1 | — | 0470-statistics-2.js |
| statsWith | 33957 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33969 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33992 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 34006 | 753 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34763 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34769 | 5 | — | 0470-statistics-2.js |
| unitKind | 34787 | 1 | — | 0470-statistics-2.js |
| convUnits | 34790 | 1 | — | 0470-statistics-2.js |
| unitShort | 34792 | 1 | — | 0470-statistics-2.js |
| unitName | 34794 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34796 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34797 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34799 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34801 | 4 | — | 0470-statistics-2.js |
| plainText | 34811 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34813 | 6 | — | 0470-statistics-2.js |
| currencySign | 34820 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34827 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34833 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34835 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34838 | 1 | — | 0470-statistics-2.js |
| unitParts | 34840 | 13 | — | 0470-statistics-2.js |
| unitWords | 34854 | 1 | — | 0470-statistics-2.js |
| unitFind | 34856 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34878 | 33 | — | 0470-statistics-2.js |
| openConverter | 34913 | 5 | — | 0470-statistics-2.js |
| convertPane | 34925 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34932 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35396 | 7 | — | 0480-tools-1.js |
| toolTexts | 35408 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35421 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35430 | 4 | — | 0480-tools-1.js |
| toolMoment | 35439 | 1 | — | 0480-tools-1.js |
| toolCopy | 35440 | 1 | — | 0480-tools-1.js |
| toolKeep | 35441 | 1 | — | 0480-tools-1.js |
| toolMemo | 35443 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35444 | 1 | — | 0480-tools-1.js |
| itApi | 35445 | 8 | — | 0480-tools-1.js |
| loadCAD | 35454 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35460 | 4 | — | 0480-tools-1.js |
| cadApi | 35464 | 12 | — | 0480-tools-1.js |
| openCAD | 35476 | 4 | — | 0480-tools-1.js |
| pickCad | 35482 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35507 | 8 | — | 0480-tools-1.js |
| cadArrived | 35515 | 26 | — | 0480-tools-1.js |
| loadAR | 35542 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35545 | 4 | — | 0480-tools-1.js |
| arApi | 35551 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35558 | 3 | — | 0480-tools-1.js |
| loadTech | 35564 | 4 | — | 0480-tools-1.js |
| jsonOf | 35568 | 1 | — | 0480-tools-1.js |
| techApi | 35569 | 23 | — | 0480-tools-1.js |
| openTech | 35592 | 3 | — | 0480-tools-1.js |
| openToolLine | 35596 | 1 | — | 0480-tools-1.js |
| itKindOf | 35601 | 17 | — | 0480-tools-1.js |
| itWork | 35618 | 4 | — | 0480-tools-1.js |
| itPreview | 35623 | 8 | — | 0480-tools-1.js |
| itCommit | 35632 | 13 | — | 0480-tools-1.js |
| updateItBand | 35648 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35664 | 3 | — | 0480-tools-1.js |
| useTool | 35667 | 12 | — | 0480-tools-1.js |
| toolRow | 35679 | 5 | — | 0480-tools-1.js |
| openTools | 35685 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35755 | 2 | — | 0480-tools-1.js |
| PV | 35758 | 23 | — | 0480-tools-1.js |
| PHYS | 35783 | 146 | — | 0480-tools-1.js |
| typedSig | 35931 | 8 | — | 0480-tools-1.js |
| sigRound | 35943 | 17 | — | 0480-tools-1.js |
| unitShow | 35961 | 1 | — | 0480-tools-1.js |
| supNum | 35962 | 1 | — | 0480-tools-1.js |
| unitDim | 35965 | 8 | — | 0480-tools-1.js |
| closedExpr | 35976 | 1 | — | 0480-tools-1.js |
| physValue | 35977 | 16 | — | 0480-tools-1.js |
| physParse | 35994 | 6 | — | 0480-tools-1.js |
| physAsk | 36013 | 1 | — | 0480-tools-1.js |
| physGate | 36015 | 25 | — | 0480-tools-1.js |
| physSolve | 36040 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 36092 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 36289 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 36290 | 1 | — | 0480-tools-1.js |
| prRng | 36293 | 5 | — | 0480-tools-1.js |
| prGcd | 36298 | 1 | — | 0480-tools-1.js |
| prQ | 36299 | 1 | — | 0480-tools-1.js |
| prQtext | 36300 | 1 | — | 0480-tools-1.js |
| prPoly | 36303 | 9 | — | 0480-tools-1.js |
| prMake | 36313 | 75 | — | 0480-tools-1.js |
| prSteps | 36389 | 1 | — | 0480-tools-1.js |
| prAsk | 36390 | 6 | — | 0480-tools-1.js |
| prAnswer | 36397 | 8 | — | 0480-tools-1.js |
| prParts | 36406 | 7 | — | 0480-tools-1.js |
| prJudge | 36414 | 23 | — | 0480-tools-1.js |
| prHint | 36438 | 11 | — | 0480-tools-1.js |
| prRedo | 36449 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36450 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36451 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36455 | 2 | — | 0480-tools-1.js |
| prIsIT | 36457 | 1 | — | 0480-tools-1.js |
| prSub | 36458 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36459 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36460 | 76 | — | 0480-tools-1.js |
| prAskIT | 36536 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36562 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36574 | 18 | — | 0480-tools-1.js |
| prHintIT | 36593 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36621 | 32 | — | 0480-tools-1.js |
| itGoName | 36769 | 6 | — | 0490-tools-2.js |
| itGo | 36775 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36780 | 23 | — | 0490-tools-2.js |
| openITIndex | 36803 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36817 | 13 | — | 0490-tools-2.js |
| prPrint | 36830 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36840 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36950 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 37034 | 1 | — | 0490-tools-2.js |
| cardOf | 37043 | 1 | — | 0490-tools-2.js |
| levelName | 37044 | 1 | — | 0490-tools-2.js |
| openLearn | 37045 | 31 | — | 0490-tools-2.js |
| cardGraph | 37077 | 37 | — | 0490-tools-2.js |
| cardExample | 37118 | 18 | — | 0490-tools-2.js |
| cardSection | 37136 | 1 | — | 0490-tools-2.js |
| symLearned | 37153 | 1 | — | 0490-tools-2.js |
| symDictInto | 37154 | 25 | — | 0490-tools-2.js |
| symExample | 37183 | 7 | — | 0490-tools-2.js |
| symSlider | 37191 | 28 | — | 0490-tools-2.js |
| openSymCard | 37220 | 25 | — | 0490-tools-2.js |
| openSymPractice | 37247 | 33 | — | 0490-tools-2.js |
| openCard | 37281 | 35 | — | 0490-tools-2.js |
| autoArgs | 37317 | 1 | — | 0490-tools-2.js |
| openAutoCard | 37318 | 28 | — | 0490-tools-2.js |
| keyWhere | 37350 | 8 | — | 0490-tools-2.js |
| howShown | 37358 | 1 | — | 0490-tools-2.js |
| howGo | 37359 | 1 | — | 0490-tools-2.js |
| howRow | 37360 | 9 | — | 0490-tools-2.js |
| cardForLine | 37370 | 24 | — | 0490-tools-2.js |
| cardKeys | 37395 | 1 | — | 0490-tools-2.js |
| cardHow | 37400 | 7 | — | 0490-tools-2.js |
| lsE | 37408 | 1 | — | 0490-tools-2.js |
| lsS | 37409 | 1 | — | 0490-tools-2.js |
| ownText | 37411 | 1 | — | 0490-tools-2.js |
| lessonFill | 37422 | 10 | — | 0490-tools-2.js |
| prHow | 37434 | 1 | — | 0490-tools-2.js |
| unitSheet | 37437 | 10 | — | 0490-tools-2.js |
| newestLine | 37450 | 1 | — | 0490-tools-2.js |
| openToolId | 37451 | 1 | — | 0490-tools-2.js |
| open3dTry | 37453 | 7 | — | 0490-tools-2.js |
| needLine | 37460 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37461 | 36 | — | 0490-tools-2.js |
| openAppCard | 37497 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37516 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37521 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37529 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37539 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37573 | 8 | — | 0500-lists.js |
| openLists | 37581 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37605 | 2 | — | 0510-result-actions.js |
| copyActs | 37607 | 1 | — | 0510-result-actions.js |
| valueSheet | 37608 | 6 | — | 0510-result-actions.js |
| resultSheet | 37622 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37635 | 7 | — | 0510-result-actions.js |
| keepResult | 37650 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37660 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37846 | 24 | — | 0520-settings.js |
| openSettings | 37870 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 38079 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 38121 | 1 | — | 0520-settings.js |
| updateChips | 38122 | 12 | — | 0520-settings.js |
| fitBar | 38142 | 6 | — | 0520-settings.js |
| fitEntry | 38168 | 33 | — | 0520-settings.js |
| fieldInSight | 38203 | 6 | — | 0520-settings.js |
| setPrecisionNow | 38213 | 10 | — | 0520-settings.js |
| precisionOther | 38224 | 6 | — | 0520-settings.js |
| cycle | 38230 | 7 | — | 0520-settings.js |
| quickNow | 38241 | 1 | — | 0520-settings.js |
| quickSheet | 38242 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 38264 | 6 | — | 0520-settings.js |
| saveSettings | 38275 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 38293 | 5 | — | 0530-about.js |
| shareApp | 38299 | 6 | — | 0530-about.js |
| sendFeedback | 38307 | 9 | — | 0530-about.js |
| openAbout | 38316 | 53 | — | 0530-about.js |
| loadLicenses | 38370 | 10 | — | 0530-about.js |
| openLicenses | 38380 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38409 | 1 | — | 0540-pro.js |
| proPrompt | 38415 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38452 | 5 | — | 0540-pro.js |
| openTerms | 38460 | 1 | — | 0540-pro.js |
| cautionLine | 38466 | 4 | — | 0540-pro.js |
| joinSentences | 38471 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38476 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38488 | 1 | — | 0540-pro.js |
| PRO_LINE | 38490 | 24 | — | 0540-pro.js |
| PRO_INFO | 38515 | 32 | — | 0540-pro.js |
| proFeatures | 38551 | 7 | — | 0540-pro.js |
| proIco | 38581 | 6 | — | 0540-pro.js |
| freeFeatures | 38588 | 6 | — | 0540-pro.js |
| openPro | 38594 | 7 | — | 0540-pro.js |
| proStrip | 38605 | 18 | — | 0540-pro.js |
| fillPro | 38623 | 78 | — | 0540-pro.js |
| buyPro | 38701 | 4 | — | 0540-pro.js |
| restorePro | 38705 | 5 | — | 0540-pro.js |
| proChanged | 38711 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38727 | 30 | — | 0550-export.js |
| plainNumber | 38762 | 4 | — | 0550-export.js |
| clearHistImport | 38774 | 4 | histImport | 0550-export.js |
| importHistory | 38778 | 6 | histImport | 0550-export.js |
| csvContext | 38799 | 6 | — | 0550-export.js |
| readContext | 38805 | 13 | — | 0550-export.js |
| mapSnapshot | 38818 | 1 | — | 0550-export.js |
| fitFormOk | 38823 | 1 | — | 0550-export.js |
| histArith | 38824 | 1 | — | 0550-export.js |
| histValueOk | 38825 | 1 | — | 0550-export.js |
| saysExact | 38828 | 1 | — | 0550-export.js |
| keptValueOk | 38829 | 1 | — | 0550-export.js |
| histDec | 38837 | 1 | — | 0550-export.js |
| histValueCell | 38856 | 1 | — | 0550-export.js |
| histSolFits | 38859 | 9 | — | 0550-export.js |
| histValueFits | 38871 | 21 | — | 0550-export.js |
| histToolFromFile | 38896 | 15 | — | 0550-export.js |
| exprForm | 38915 | 1 | — | 0550-export.js |
| histKeyExpr | 38916 | 1 | — | 0550-export.js |
| histFromComma | 38918 | 7 | — | 0550-export.js |
| histFromFile | 38929 | 6 | — | 0550-export.js |
| histExprFromFile | 38938 | 4 | — | 0550-export.js |
| histMinute | 38944 | 1 | — | 0550-export.js |
| histFileSame | 38957 | 23 | — | 0550-export.js |
| histAnswerKey | 38983 | 6 | — | 0550-export.js |
| histSameLine | 38992 | 2 | — | 0550-export.js |
| renumberRead | 38998 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 39013 | 6 | — | 0550-export.js |
| parseHistoryFile | 39020 | 102 | — | 0550-export.js |
| histCsvKey | 39148 | 1 | — | 0550-export.js |
| readHistoryFile | 39157 | 85 | histPinned | 0550-export.js |
| historyFileText | 39246 | 1 | — | 0550-export.js |
| exportHistory | 39249 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 39273 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 39278 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 39286 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 39296 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 39302 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 39311 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 39329 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39359 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39382 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39394 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39405 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39446 | 7 | — | 0570-back-pause.js |
| resetKeys | 39457 | 5 | — | 0570-back-pause.js |
| resetSheet | 39462 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39487 | 12 | — | 0570-back-pause.js |
| undoReady | 39501 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39505 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39507 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39510 | 7 | — | 0570-back-pause.js |
| resetAll | 39517 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39547 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39556 | 23 | — | 0570-back-pause.js |
| defsOf | 39579 | 1 | — | 0570-back-pause.js |
| namesGone | 39581 | 10 | — | 0570-back-pause.js |
| putBackLater | 39594 | 7 | — | 0570-back-pause.js |
| lostSheet | 39603 | 10 | — | 0570-back-pause.js |
| resetUndo | 39613 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39674 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39683 | 4 | — | 0570-back-pause.js |
| plainObj | 39687 | 1 | — | 0570-back-pause.js |
| keptInner | 39689 | 1 | — | 0570-back-pause.js |
| nameOk | 39691 | 1 | — | 0570-back-pause.js |
| textOk | 39692 | 1 | — | 0570-back-pause.js |
| defVarOk | 39693 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39694 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39697 | 2 | — | 0570-back-pause.js |
| backupValue | 39700 | 57 | — | 0570-back-pause.js |
| backupCheck | 39760 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39809 | 4 | — | 0570-back-pause.js |
| utf8Size | 39834 | 10 | — | 0570-back-pause.js |
| megabytes | 39844 | 1 | — | 0570-back-pause.js |
| groupedInt | 39845 | 1 | — | 0570-back-pause.js |
| backupOver | 39847 | 35 | — | 0570-back-pause.js |
| backupData | 39883 | 24 | — | 0570-back-pause.js |
| backupExport | 39907 | 31 | — | 0570-back-pause.js |
| backupSaved | 39939 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39953 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39971 | 13 | — | 0570-back-pause.js |
| backupArrived | 39985 | 7 | — | 0570-back-pause.js |
| backupSheet | 39993 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 40023 | 1 | — | 0570-back-pause.js |
| defineEach | 40025 | 13 | — | 0570-back-pause.js |
| backupApply | 40038 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 40089 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 40090 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 40123 | 3 | — | 0580-boot.js |
| activeSkin | 40126 | 1 | — | 0580-boot.js |
| skinFace | 40128 | 6 | — | 0580-boot.js |
| openSettingAt | 40135 | 8 | — | 0580-boot.js |
| openThemes | 40144 | 5 | — | 0580-boot.js |
| closeSkinTip | 40154 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 40155 | 21 | skinTip | 0580-boot.js |
| tellBars | 40179 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 40189 | 7 | — | 0580-boot.js |
| addKeyHint | 40197 | 4 | — | 0580-boot.js |
| syncKeyHints | 40201 | 6 | — | 0580-boot.js |
| fitKeyHints | 40209 | 13 | — | 0580-boot.js |
| applyTheme | 40223 | 26 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 40257 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 40283 | 18 | — | 0580-boot.js |
| chooseLanguage | 40304 | 5 | — | 0580-boot.js |
| langAutoLabel | 40310 | 5 | — | 0580-boot.js |
| langAutoNote | 40315 | 1 | — | 0580-boot.js |
| setLanguage | 40316 | 27 | — | 0580-boot.js |
| laterScript | 40372 | 23 | — | 0580-boot.js |
| holdTaps | 40397 | 18 | — | 0580-boot.js |
| readKatex | 40416 | 19 | — | 0580-boot.js |
| wordsMoved | 40439 | 7 | — | 0580-boot.js |
| afterStart | 40446 | 1 | — | 0580-boot.js |
| boot | 40447 | 38 | — | 0580-boot.js |
| startEngine | 40487 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40489 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40536 | 7 | — | 0580-boot.js |
