# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,637、ページの関数の一番上の関数 1,817、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25001 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33182 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32200 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26421 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5939 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34105 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24745 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27876 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30003 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15071 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36974 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18453 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27091 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23830 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9925 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21136 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35256 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22823 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21908 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18676 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12449 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23622 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31793 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28305 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19240 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34951 | 146 | tools | 0480-tools-1.js |
| revShells | 17932 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18196 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5235 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15775 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12619 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1939 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2934 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1760 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11667 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1946 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2439 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28486 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9033 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2901 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28599 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32072 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1943 | 61 | 2 | keepLine, releaseKept |
| histSel | 1920 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1948 | 8 | 2 | liveCell, liveCellOff |
| page | 2230 | 8 | 2 | setPage, settingsChanged |
| sugData | 13811 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1922 | 5 | 2 | memAdd, memOp |
| backupTip | 39174 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1920 | 4 | 2 | closeNews, showNews |
| fromBand | 1949 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5861 | 4 | 2 | commit, commitWork |
| stopping | 5861 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39239 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1920 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1948 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2019 | 2 | 2 | autoFold, foldKeys |
| refitT | 909 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 995 | 1 | 2 | openSettings, saveSettings |
| livePending | 1947 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3717 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5861 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13132 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13811 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37868 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38482 | 1 | 2 | fileSaved, saveText |
| S | 958 | 81 | 1 | openSettings |
| NF | 1027 | 46 | 1 | applyNumFmt |
| commaMode | 1027 | 30 | 1 | applyNumFmt |
| engineReady | 3717 | 13 | 1 | tryEngine |
| ansNos | 1778 | 10 | 1 | setAnsNos |
| PRO | 1318 | 6 | 1 | proChanged |
| dualKeys | 2439 | 6 | 1 | applyDualKeys |
| keysFolded | 2483 | 6 | 1 | foldKeys |
| rpnKeys | 2394 | 5 | 1 | buildKeypad |
| histTouching | 1962 | 4 | 1 | histTouchEnd |
| digitsSeen | 29419 | 4 | 1 | digitsMark |
| histReveal | 1952 | 3 | 1 | revealHistLine |
| pinch | 2079 | 3 | 1 | bindPinch |
| engineName | 37380 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1947 | 2 | 1 | showPreview |
| progEl | 2611 | 2 | 1 | progBand |
| rpnEl | 2811 | 2 | 1 | rpnPaint |
| previewTimer | 3717 | 2 | 1 | exprChanged |
| busyTimer | 5861 | 2 | 1 | commitWork |
| flashTimer | 6232 | 2 | 1 | flashRecorded |
| iRad | 16186 | 2 | 1 | computeCurveSolid |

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
| givenExpr | 3630 | 52 | — | 0090-elements-2.js |
| stopped | 3683 | 1 | — | 0090-elements-2.js |
| partOnly | 3685 | 14 | — | 0090-elements-2.js |
| leftOver | 3700 | 4 | — | 0090-elements-2.js |
| normalizeField | 3707 | 7 | — | 0090-elements-2.js |
| draftNow | 3719 | 1 | — | 0090-elements-2.js |
| noteField | 3724 | 9 | — | 0090-elements-2.js |
| stepField | 3733 | 13 | — | 0090-elements-2.js |
| syncTyping | 3769 | 1 | — | 0090-elements-2.js |
| exprChanged | 3770 | 21 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3793 | 1 | — | 0090-elements-2.js |
| asRead | 3794 | 1 | — | 0090-elements-2.js |
| treeProblem | 3802 | 28 | — | 0090-elements-2.js |
| isOpen | 3831 | 1 | — | 0090-elements-2.js |
| updateMathView | 3835 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3868 | 9 | — | 0090-elements-2.js |
| mathMarks | 3880 | 9 | — | 0090-elements-2.js |
| naturalSource | 3895 | 8 | — | 0090-elements-2.js |
| revealAt | 3903 | 10 | — | 0090-elements-2.js |
| revealIn | 3914 | 5 | — | 0090-elements-2.js |
| inputNotes | 3965 | 72 | — | 0090-elements-2.js |
| withNotes | 4039 | 10 | — | 0090-elements-2.js |
| previewFor | 4051 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4076 | 9 | — | 0090-elements-2.js |
| previewRefs | 4088 | 9 | — | 0090-elements-2.js |
| stopPreview | 4099 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4100 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4139 | 17 | — | 0090-elements-2.js |
| resultOf | 4158 | 1 | — | 0090-elements-2.js |
| shownText | 4159 | 6 | — | 0090-elements-2.js |
| displayResult | 4165 | 7 | — | 0090-elements-2.js |
| typedAgain | 4176 | 5 | — | 0090-elements-2.js |
| copyResultText | 4181 | 5 | — | 0090-elements-2.js |
| latexOf | 4189 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4223 | 20 | — | 0090-elements-2.js |
| ungroupText | 4245 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4251 | 4 | — | 0090-elements-2.js |
| resultText | 4255 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4266 | 40 | — | 0090-elements-2.js |
| supText | 4319 | 1 | — | 0090-elements-2.js |
| topApprox | 4321 | 13 | — | 0090-elements-2.js |
| answerWords | 4337 | 6 | — | 0090-elements-2.js |
| resultLines | 4344 | 7 | — | 0090-elements-2.js |
| hasUnits | 4352 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4360 | 7 | — | 0090-elements-2.js |
| numberNodes | 4370 | 41 | — | 0090-elements-2.js |
| plainInto | 4412 | 14 | — | 0090-elements-2.js |
| groupText | 4432 | 14 | — | 0090-elements-2.js |
| mathWords | 4450 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4514 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4545 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4582 | 7 | — | 0090-elements-2.js |
| showResult | 4590 | 9 | — | 0090-elements-2.js |
| nearFit | 4599 | 12 | — | 0090-elements-2.js |
| showOnly | 4611 | 20 | — | 0090-elements-2.js |
| showReply | 4631 | 1 | — | 0090-elements-2.js |
| fitLines | 4634 | 37 | — | 0090-elements-2.js |
| isMathWord | 4674 | 1 | — | 0090-elements-2.js |
| mathResult | 4677 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4892 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4893 | 6 | — | 0090-elements-2.js |
| argName | 4979 | 8 | — | 0090-elements-2.js |
| argNames | 4987 | 1 | — | 0090-elements-2.js |
| kindText | 4988 | 7 | — | 0090-elements-2.js |
| localMessage | 4997 | 16 | — | 0090-elements-2.js |
| sayable | 5021 | 1 | — | 0090-elements-2.js |
| POLE | 5022 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5023 | 1 | — | 0090-elements-2.js |
| typedCall | 5025 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5029 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5040 | 1 | — | 0100-giac-1.js |
| casKind | 5044 | 4 | — | 0100-giac-1.js |
| lateReply | 5048 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5050 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5063 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5064 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5074 | 7 | — | 0100-giac-1.js |
| casHint | 5082 | 13 | — | 0100-giac-1.js |
| casLoad | 5098 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5102 | 9 | — | 0100-giac-1.js |
| casFailText | 5113 | 1 | — | 0100-giac-1.js |
| casPlain | 5120 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5121 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5126 | 6 | — | 0100-giac-1.js |
| casChecks | 5135 | 1 | — | 0100-giac-1.js |
| casSame | 5136 | 1 | — | 0100-giac-1.js |
| casClose | 5136 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5137 | 1 | — | 0100-giac-1.js |
| casCheck | 5137 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5144 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5174 | 21 | — | 0100-giac-1.js |
| casAngled | 5200 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5206 | 16 | — | 0100-giac-1.js |
| casSigned | 5225 | 9 | — | 0100-giac-1.js |
| casTry | 5235 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5383 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5406 | 65 | — | 0100-giac-1.js |
| whyNone | 5472 | 6 | — | 0100-giac-1.js |
| topArgs | 5479 | 10 | — | 0100-giac-1.js |
| orderNote | 5491 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5494 | 1 | — | 0100-giac-1.js |
| engineForm | 5495 | 1 | — | 0100-giac-1.js |
| exactAgain | 5506 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5517 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5555 | 15 | — | 0100-giac-1.js |
| quantityName | 5570 | 1 | — | 0100-giac-1.js |
| dimText | 5572 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5584 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5594 | 11 | — | 0100-giac-1.js |
| targetOf | 5606 | 19 | — | 0100-giac-1.js |
| dimSum | 5626 | 1 | — | 0100-giac-1.js |
| powersOf | 5627 | 1 | — | 0100-giac-1.js |
| sourceOf | 5629 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5648 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5649 | 1 | — | 0100-giac-1.js |
| otherKind | 5650 | 1 | — | 0100-giac-1.js |
| nearKind | 5653 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5711 | 25 | — | 0100-giac-1.js |
| showPreview | 5744 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5756 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5757 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5758 | 39 | — | 0100-giac-1.js |
| inchHint | 5800 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5814 | 1 | — | 0100-giac-1.js |
| symbolNote | 5817 | 21 | — | 0100-giac-1.js |
| inNote | 5839 | 4 | — | 0100-giac-1.js |
| inchNote | 5843 | 10 | — | 0100-giac-1.js |
| cutMessage | 5854 | 6 | — | 0100-giac-1.js |
| STARTING | 5861 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5876 | 1 | — | 0100-giac-1.js |
| fieldStep | 5877 | 1 | — | 0100-giac-1.js |
| later | 5878 | 1 | — | 0100-giac-1.js |
| waits | 5879 | 1 | — | 0100-giac-1.js |
| commit | 5900 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5919 | 5 | — | 0100-giac-1.js |
| unanswered | 5926 | 7 | — | 0100-giac-1.js |
| exactCame | 5936 | 3 | — | 0100-giac-1.js |
| commitWork | 5939 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6224 | 1 | — | 0100-giac-1.js |
| keptStale | 6225 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6229 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6233 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6244 | 11 | — | 0100-giac-1.js |
| keepLine | 6255 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6296 | 20 | — | 0100-giac-1.js |
| releaseKept | 6318 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6350 | 1 | — | 0100-giac-1.js |
| keptCut | 6357 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6408 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6433 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6466 | 16 | — | 0100-giac-1.js |
| definitionKept | 6484 | 23 | — | 0100-giac-1.js |
| definitionMade | 6507 | 11 | — | 0100-giac-1.js |
| setInput | 6518 | 12 | — | 0100-giac-1.js |
| hasAns | 6536 | 1 | — | 0110-giac-2.js |
| ansResolved | 6537 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6558 | 7 | — | 0110-giac-2.js |
| announce | 6590 | 7 | — | 0110-giac-2.js |
| formBoxes | 6623 | 1 | — | 0110-giac-2.js |
| cfRow | 6625 | 1 | — | 0110-giac-2.js |
| cfCol | 6626 | 1 | — | 0110-giac-2.js |
| cfOp | 6627 | 1 | — | 0110-giac-2.js |
| cfBig | 6628 | 1 | — | 0110-giac-2.js |
| cfT | 6629 | 1 | — | 0110-giac-2.js |
| cfLbl | 6630 | 1 | — | 0110-giac-2.js |
| textWidth | 6730 | 1 | — | 0110-giac-2.js |
| cfTeX | 6732 | 1 | — | 0110-giac-2.js |
| renderTeX | 6733 | 4 | — | 0110-giac-2.js |
| scanBox | 6741 | 11 | — | 0110-giac-2.js |
| boxText | 6753 | 5 | — | 0110-giac-2.js |
| asUnknown | 6761 | 5 | — | 0110-giac-2.js |
| formUnknown | 6769 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6771 | 9 | — | 0110-giac-2.js |
| formVar | 6781 | 5 | — | 0110-giac-2.js |
| formValue | 6786 | 10 | — | 0110-giac-2.js |
| eqNames | 6797 | 4 | — | 0110-giac-2.js |
| countEq | 6801 | 1 | — | 0110-giac-2.js |
| formProblems | 6803 | 36 | — | 0110-giac-2.js |
| formMissing | 6840 | 9 | — | 0110-giac-2.js |
| openForm | 6850 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6973 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7035 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7059 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7109 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7113 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7148 | 7 | — | 0110-giac-2.js |
| showCellPos | 7155 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7160 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7189 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7199 | 1 | — | 0110-giac-2.js |
| buildEquations | 7200 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7234 | 2 | — | 0110-giac-2.js |
| removeEquation | 7236 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7247 | 6 | — | 0110-giac-2.js |
| eqSide | 7254 | 5 | — | 0110-giac-2.js |
| solveExpr | 7259 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7273 | 4 | — | 0110-giac-2.js |
| closeForm | 7277 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7289 | 4 | — | 0110-giac-2.js |
| focusBox | 7296 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7305 | 11 | — | 0110-giac-2.js |
| formEnter | 7319 | 17 | — | 0110-giac-2.js |
| formChanged | 7336 | 68 | — | 0110-giac-2.js |
| revealResult | 7408 | 14 | — | 0110-giac-2.js |
| formInsert | 7423 | 17 | — | 0110-giac-2.js |
| formCalculate | 7440 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7473 | 8 | — | 0110-giac-2.js |
| formRestore | 7481 | 8 | — | 0110-giac-2.js |
| formRemember | 7490 | 19 | — | 0110-giac-2.js |
| keepDraft | 7512 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7517 | 5 | — | 0110-giac-2.js |
| formStep | 7523 | 14 | — | 0110-giac-2.js |
| formClear | 7537 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7548 | 23 | — | 0110-giac-2.js |
| matrixCells | 7572 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7582 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7595 | 8 | — | 0110-giac-2.js |
| tableIn | 7612 | 18 | — | 0110-giac-2.js |
| splitRow | 7630 | 1 | — | 0110-giac-2.js |
| pasteValue | 7646 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7654 | 10 | — | 0110-giac-2.js |
| pastedValues | 7665 | 7 | — | 0110-giac-2.js |
| pastedCells | 7673 | 8 | — | 0110-giac-2.js |
| pasteText | 7683 | 6 | — | 0110-giac-2.js |
| clipApi | 7692 | 1 | — | 0110-giac-2.js |
| clipShow | 7695 | 4 | — | 0110-giac-2.js |
| clipLook | 7699 | 8 | — | 0110-giac-2.js |
| clipPaste | 7707 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7720 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7789 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7798 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7827 | 27 | — | 0110-giac-2.js |
| parseBlock | 7855 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7869 | 21 | — | 0110-giac-2.js |
| formPaste | 7890 | 28 | — | 0110-giac-2.js |
| splitTop | 7920 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7931 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7974 | 9 | — | 0110-giac-2.js |
| hasX | 7989 | 1 | — | 0110-giac-2.js |
| r6 | 7990 | 1 | — | 0110-giac-2.js |
| eqVars | 7991 | 4 | — | 0110-giac-2.js |
| formGraphable | 7995 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8015 | 12 | — | 0110-giac-2.js |
| around | 8027 | 1 | — | 0110-giac-2.js |
| pairText | 8029 | 1 | — | 0110-giac-2.js |
| formGraph | 8030 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8114 | 11 | — | 0120-giac-3.js |
| plotSystem | 8126 | 15 | — | 0120-giac-3.js |
| matrixRows | 8152 | 15 | — | 0120-giac-3.js |
| graphRoute | 8167 | 39 | — | 0120-giac-3.js |
| graphOf | 8206 | 23 | — | 0120-giac-3.js |
| graphLabel | 8230 | 2 | — | 0120-giac-3.js |
| plottable | 8237 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8246 | 1 | — | 0120-giac-3.js |
| beforeClose | 8248 | 4 | — | 0120-giac-3.js |
| selectBox | 8254 | 17 | — | 0120-giac-3.js |
| firstPart | 8273 | 1 | — | 0120-giac-3.js |
| referenceParts | 8287 | 1 | — | 0120-giac-3.js |
| referenceText | 8288 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8289 | 1 | — | 0120-giac-3.js |
| lineRefs | 8291 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8292 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8319 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8341 | 1 | — | 0120-giac-3.js |
| asValue | 8344 | 1 | — | 0120-giac-3.js |
| refsPut | 8346 | 23 | — | 0120-giac-3.js |
| putAns | 8375 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8386 | 1 | — | 0120-giac-3.js |
| isOwnName | 8397 | 1 | — | 0120-giac-3.js |
| ansApart | 8398 | 1 | — | 0120-giac-3.js |
| ansFixed | 8399 | 12 | — | 0120-giac-3.js |
| ansNot | 8411 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8425 | 1 | — | 0120-giac-3.js |
| hasConstant | 8458 | 4 | — | 0120-giac-3.js |
| rowValue | 8463 | 9 | — | 0120-giac-3.js |
| wrapValue | 8477 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8480 | 7 | — | 0120-giac-3.js |
| roundHowText | 8488 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8494 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8500 | 1 | — | 0120-giac-3.js |
| sureZeros | 8505 | 6 | — | 0120-giac-3.js |
| endsOf | 8512 | 4 | — | 0120-giac-3.js |
| farFrom | 8517 | 8 | — | 0120-giac-3.js |
| halfUlp | 8526 | 1 | — | 0120-giac-3.js |
| keptValue | 8534 | 11 | — | 0120-giac-3.js |
| applyUnc | 8547 | 1 | — | 0120-giac-3.js |
| settlePM | 8552 | 1 | — | 0120-giac-3.js |
| settleUnc | 8557 | 24 | — | 0120-giac-3.js |
| pmRight | 8598 | 1 | — | 0120-giac-3.js |
| lossKind | 8599 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8614 | 1 | — | 0120-giac-3.js |
| lossFound | 8618 | 18 | — | 0120-giac-3.js |
| settleLoss | 8638 | 35 | — | 0120-giac-3.js |
| lossPreview | 8675 | 6 | — | 0120-giac-3.js |
| decParts | 8683 | 1 | — | 0120-giac-3.js |
| sigDigits | 8685 | 1 | — | 0120-giac-3.js |
| roundSig | 8687 | 1 | — | 0120-giac-3.js |
| decAgree | 8689 | 1 | — | 0120-giac-3.js |
| curPrecision | 8691 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8695 | 1 | — | 0120-giac-3.js |
| ansBack | 8711 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8728 | 1 | — | 0120-giac-3.js |
| bigGet | 8734 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8737 | 1 | — | 0120-giac-3.js |
| bigTried | 8738 | 1 | — | 0120-giac-3.js |
| hpGet | 8739 | 1 | — | 0120-giac-3.js |
| selUnc | 8743 | 5 | — | 0120-giac-3.js |
| lineUsable | 8749 | 1 | — | 0120-giac-3.js |
| refApprox | 8751 | 7 | — | 0120-giac-3.js |
| refineRefs | 8762 | 36 | — | 0120-giac-3.js |
| askExact | 8808 | 8 | — | 0120-giac-3.js |
| askValue | 8816 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8832 | 23 | — | 0120-giac-3.js |
| knowSure | 8857 | 26 | — | 0120-giac-3.js |
| sureRefs | 8884 | 6 | — | 0120-giac-3.js |
| lineAgain | 8895 | 1 | — | 0120-giac-3.js |
| ungrouped | 8896 | 1 | — | 0120-giac-3.js |
| bigExact | 8897 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8938 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8950 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8956 | 4 | — | 0120-giac-3.js |
| insertResult | 8961 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 9000 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9009 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9011 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9017 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9018 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9026 | 1 | — | 0120-giac-3.js |
| renderHistory | 9034 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9073 | 6 | — | 0120-giac-3.js |
| drawOlder | 9079 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9097 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9101 | 12 | — | 0120-giac-3.js |
| historyItem | 9114 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9177 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9203 | 16 | — | 0120-giac-3.js |
| oneItems | 9226 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9227 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9228 | 11 | — | 0120-giac-3.js |
| oneLines | 9239 | 14 | — | 0120-giac-3.js |
| edgeFade | 9255 | 6 | — | 0120-giac-3.js |
| fadeSel | 9265 | 1 | — | 0120-giac-3.js |
| fadesIn | 9266 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9279 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9292 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9323 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9375 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9376 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9384 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9419 | 1 | — | 0120-giac-3.js |
| historyMenu | 9420 | 93 | — | 0120-giac-3.js |
| functionOfX | 9515 | 8 | — | 0120-giac-3.js |
| outerParens | 9524 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9539 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9598 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9608 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9620 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9635 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9640 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9653 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9655 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9668 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9671 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9692 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9698 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9699 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9706 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9736 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9737 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9741 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9759 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9877 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9925 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10116 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10178 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10213 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10234 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11348 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11362 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11365 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11371 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11372 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11389 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11393 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11394 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11406 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11416 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11478 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11518 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11651 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11693 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11700 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11701 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11713 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11714 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11715 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11716 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11722 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11748 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11762 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11769 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11785 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11854 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11896 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11905 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11914 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11923 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11933 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11949 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11957 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11963 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11979 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11984 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11996 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11997 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11999 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12002 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12008 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12021 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12022 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12024 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12031 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12052 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12063 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12074 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12095 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12105 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12115 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12122 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12130 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12131 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12180 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12184 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12194 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12243 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12261 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12262 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12263 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12264 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12267 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12272 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12279 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12282 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12295 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12297 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12308 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12316 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12344 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12346 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12360 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12376 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12410 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12424 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12431 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12432 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12444 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12449 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12611 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12621 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12639 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12648 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12669 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12675 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12696 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12702 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12712 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12727 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12760 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12765 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12804 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12834 | 4 | — | 0150-a-line-of-the.js |
| layers | 12838 | 17 | — | 0150-a-line-of-the.js |
| panel | 12857 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12902 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12977 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13008 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13025 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13076 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13106 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13133 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13138 | 14 | — | 0160-examples.js |
| runStarter | 13152 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13162 | 1 | — | 0160-examples.js |
| useExample | 13304 | 4 | — | 0160-examples.js |
| openExamples | 13308 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13344 | 8 | — | 0170-catalogs.js |
| readCatalog | 13359 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13425 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13433 | 7 | — | 0170-catalogs.js |
| catName | 13481 | 1 | — | 0170-catalogs.js |
| openCatalog | 13651 | 67 | — | 0170-catalogs.js |
| localName | 13723 | 8 | — | 0170-catalogs.js |
| catalogRow | 13731 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13771 | 6 | — | 0170-catalogs.js |
| argSep | 13779 | 1 | — | 0170-catalogs.js |
| syntaxText | 13780 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13791 | 4 | — | 0170-catalogs.js |
| useItem | 13795 | 5 | — | 0170-catalogs.js |
| unitText | 13838 | 5 | — | 0170-catalogs.js |
| loadSugData | 13843 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13850 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13878 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13894 | 15 | — | 0170-catalogs.js |
| unitsIn | 13911 | 14 | — | 0170-catalogs.js |
| unitNote | 13925 | 1 | — | 0170-catalogs.js |
| conversionChips | 13965 | 13 | — | 0170-catalogs.js |
| nameChips | 13980 | 40 | — | 0170-catalogs.js |
| unitCategory | 14021 | 4 | — | 0170-catalogs.js |
| showSuggest | 14025 | 11 | — | 0170-catalogs.js |
| applySuggest | 14037 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14064 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14106 | 62 | — | 0170-catalogs.js |
| argContext | 14174 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14192 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14229 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14261 | 1 | — | 0180-plot.js |
| topParts | 14263 | 12 | — | 0180-plot.js |
| topEquals | 14276 | 9 | — | 0180-plot.js |
| polarText | 14286 | 1 | — | 0180-plot.js |
| lineItems | 14288 | 28 | — | 0180-plot.js |
| equal2dKey | 14320 | 1 | — | 0180-plot.js |
| equal2dFor | 14321 | 9 | — | 0180-plot.js |
| plotItems | 14330 | 7 | — | 0180-plot.js |
| itemDefines | 14340 | 1 | — | 0180-plot.js |
| boxKind | 14355 | 1 | — | 0180-plot.js |
| tRange | 14357 | 1 | — | 0180-plot.js |
| sampleCurve | 14359 | 28 | — | 0180-plot.js |
| marchCells | 14389 | 48 | — | 0180-plot.js |
| gridAxis | 14437 | 1 | — | 0180-plot.js |
| computeImplicit | 14439 | 50 | — | 0180-plot.js |
| implicitWindow | 14490 | 8 | — | 0180-plot.js |
| shownExpr | 14501 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14513 | 1 | — | 0190-sliders.js |
| fkLetters | 14516 | 4 | — | 0190-sliders.js |
| sliderLetters | 14520 | 10 | — | 0190-sliders.js |
| withSliders | 14531 | 4 | — | 0190-sliders.js |
| sliderOf | 14538 | 9 | — | 0190-sliders.js |
| sliderSet | 14547 | 5 | — | 0190-sliders.js |
| sliderValues | 14552 | 5 | — | 0190-sliders.js |
| sliderShown | 14557 | 1 | — | 0190-sliders.js |
| sliderBox | 14560 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14688 | 22 | — | 0190-sliders.js |
| sliderGif | 14712 | 39 | — | 0190-sliders.js |
| frameWithBand | 14752 | 12 | — | 0190-sliders.js |
| closedCurve | 14766 | 6 | — | 0190-sliders.js |
| selfCrossings | 14778 | 35 | — | 0190-sliders.js |
| crossesItself | 14813 | 40 | — | 0190-sliders.js |
| polarCover | 14862 | 42 | — | 0190-sliders.js |
| overlapShare | 14904 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14944 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14975 | 1 | — | 0190-sliders.js |
| curveValue | 14976 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14997 | 23 | — | 0190-sliders.js |
| computeCurves | 15020 | 12 | — | 0190-sliders.js |
| curvesBox | 15033 | 8 | — | 0190-sliders.js |
| drawCurves | 15041 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15061 | 10 | — | 0190-sliders.js |
| openPlot | 15071 | 213 | — | 0190-sliders.js |
| openPlotWith | 15292 | 30 | — | 0190-sliders.js |
| askEngine | 15327 | 4 | — | 0190-sliders.js |
| askNumber | 15336 | 4 | — | 0190-sliders.js |
| askText | 15342 | 1 | — | 0190-sliders.js |
| withoutC | 15346 | 8 | — | 0190-sliders.js |
| applyPending | 15355 | 45 | — | 0190-sliders.js |
| compute | 15400 | 98 | — | 0190-sliders.js |
| autoView | 15498 | 50 | — | 0190-sliders.js |
| ctlRoom | 15549 | 4 | — | 0190-sliders.js |
| withoutRoom | 15554 | 5 | — | 0190-sliders.js |
| gifRoom | 15560 | 5 | — | 0190-sliders.js |
| niceStep | 15565 | 6 | — | 0190-sliders.js |
| fmt | 15572 | 7 | — | 0190-sliders.js |
| gridValues | 15581 | 8 | — | 0190-sliders.js |
| viewOk | 15590 | 4 | — | 0190-sliders.js |
| draw | 15594 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15705 | 27 | — | 0190-sliders.js |
| shortValue | 15734 | 10 | — | 0190-sliders.js |
| zoom | 15744 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15775 | 134 | — | 0190-sliders.js |
| showPoint | 15909 | 22 | — | 0190-sliders.js |
| setItems | 15932 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15964 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16012 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16013 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16018 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16034 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16038 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16039 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16054 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16083 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16097 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16122 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16184 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16189 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16190 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16192 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16196 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16208 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16222 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16228 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16237 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16263 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16281 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16305 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16317 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16326 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16329 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16331 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16339 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16359 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16382 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16390 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16392 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16406 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16432 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16434 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16440 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16462 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16464 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16484 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16507 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16513 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16520 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16542 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16573 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16579 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16589 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16621 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16641 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16643 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16653 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16671 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16679 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16686 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16703 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16715 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16728 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16730 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16735 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16741 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16742 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16744 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16745 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16752 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16762 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16770 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16822 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16843 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16848 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16856 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16871 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16903 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16972 | 65 | — | 0230-area.js |
| syncAreaBox | 17038 | 8 | — | 0230-area.js |
| setAreaOpen | 17048 | 11 | — | 0230-area.js |
| revToggled | 17061 | 11 | — | 0230-area.js |
| revFailed | 17080 | 6 | — | 0230-area.js |
| revLit | 17086 | 1 | — | 0230-area.js |
| revTo3d | 17087 | 25 | — | 0230-area.js |
| revHint | 17114 | 13 | — | 0230-area.js |
| revReady | 17129 | 7 | — | 0230-area.js |
| buildShapes | 17140 | 27 | — | 0230-area.js |
| buildShapes2d | 17167 | 1 | — | 0230-area.js |
| drawShape2d | 17170 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17182 | 23 | — | 0230-area.js |
| areaG | 17205 | 1 | — | 0230-area.js |
| areaTyped | 17209 | 1 | — | 0230-area.js |
| areaPairChanged | 17210 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17282 | 16 | — | 0230-area.js |
| findCrossings | 17302 | 44 | — | 0230-area.js |
| crossingsOver | 17349 | 12 | — | 0230-area.js |
| short | 17362 | 1 | — | 0230-area.js |
| splitRoots | 17364 | 8 | — | 0230-area.js |
| computeArea | 17375 | 12 | — | 0230-area.js |
| areaNotDrawn | 17388 | 10 | — | 0230-area.js |
| areaKey | 17399 | 4 | — | 0230-area.js |
| showAreaMode | 17403 | 7 | — | 0230-area.js |
| setAreaMode | 17410 | 11 | — | 0230-area.js |
| revealArea | 17422 | 9 | — | 0230-area.js |
| computeAreaOnly | 17432 | 95 | — | 0230-area.js |
| seriesY | 17529 | 11 | — | 0230-area.js |
| drawArea | 17540 | 88 | — | 0230-area.js |
| fmtK | 17629 | 5 | — | 0230-area.js |
| revState | 17635 | 4 | — | 0230-area.js |
| revUndoable | 17639 | 12 | — | 0230-area.js |
| revRestore | 17651 | 7 | — | 0230-area.js |
| revOpen | 17659 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17678 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17679 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17681 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17686 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17698 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17701 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17714 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17729 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17778 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17785 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17792 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17803 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17826 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17847 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17861 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17871 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17875 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17930 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17932 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18078 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18105 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18196 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18342 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18374 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18387 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18403 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18404 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18406 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18418 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18431 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18438 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18442 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18453 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18659 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18676 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18842 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18860 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18863 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18887 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18907 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18914 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18939 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18952 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19018 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19131 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19166 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19179 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19209 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19231 | 1 | — | 0260-volume.js |
| shapeTo3d | 19233 | 7 | — | 0260-volume.js |
| buildVolume3d | 19240 | 146 | — | 0260-volume.js |
| volumeAuto | 19388 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19400 | 7 | — | 0260-volume.js |
| drawSphere | 19409 | 26 | — | 0260-volume.js |
| clearVolume | 19436 | 8 | — | 0260-volume.js |
| setVolumeShade | 19446 | 15 | — | 0260-volume.js |
| solidNow | 19469 | 7 | — | 0260-volume.js |
| showSolidValues | 19476 | 17 | — | 0260-volume.js |
| solidRefresh | 19494 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19499 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19506 | 30 | — | 0260-volume.js |
| volumeSetup | 19537 | 10 | — | 0260-volume.js |
| realRegion | 19557 | 10 | — | 0260-volume.js |
| findRealRegion | 19567 | 58 | — | 0260-volume.js |
| signChanges | 19626 | 9 | — | 0260-volume.js |
| polar | 19635 | 1 | — | 0260-volume.js |
| regionExpr | 19638 | 6 | — | 0260-volume.js |
| regionNumeric | 19646 | 10 | — | 0260-volume.js |
| regionDigits | 19657 | 1 | — | 0260-volume.js |
| regionExact | 19663 | 1 | — | 0260-volume.js |
| regionIntegral | 19666 | 8 | — | 0260-volume.js |
| aboutValue | 19675 | 1 | — | 0260-volume.js |
| computeVolume | 19678 | 32 | — | 0260-volume.js |
| encOffer | 19713 | 9 | — | 0260-volume.js |
| computeSurface | 19724 | 71 | — | 0260-volume.js |
| encD | 19818 | 1 | — | 0260-volume.js |
| encGrid | 19820 | 5 | — | 0260-volume.js |
| encParts | 19826 | 22 | — | 0260-volume.js |
| encEdge | 19850 | 14 | — | 0260-volume.js |
| nearSimples | 19865 | 12 | — | 0260-volume.js |
| nearSimple | 19877 | 1 | — | 0260-volume.js |
| shiftSq | 19879 | 1 | — | 0260-volume.js |
| encValues | 19881 | 1 | — | 0260-volume.js |
| encRound | 19883 | 39 | — | 0260-volume.js |
| encRect | 19924 | 33 | — | 0260-volume.js |
| encSum | 19959 | 28 | — | 0260-volume.js |
| encNumeric | 19989 | 6 | — | 0260-volume.js |
| encText | 19996 | 12 | — | 0260-volume.js |
| encExpr | 20010 | 13 | — | 0260-volume.js |
| encIntegral | 20025 | 20 | — | 0260-volume.js |
| encRegion | 20048 | 34 | — | 0260-volume.js |
| computeEnclosed | 20083 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20173 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20174 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20187 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20199 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20220 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20222 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20322 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20395 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20412 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20412 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20414 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20422 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20437 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20445 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20451 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20486 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20496 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20508 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20592 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20598 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20607 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20686 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20688 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20697 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20722 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20753 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20819 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20839 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20852 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20863 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20864 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20870 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20928 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20929 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20929 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20930 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20931 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20932 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20933 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20970 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20984 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20985 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20991 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21015 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21024 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21059 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21066 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21069 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21076 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21094 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21101 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21129 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21135 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21136 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21326 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21339 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21389 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21397 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21413 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21447 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21465 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21466 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21473 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21479 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21491 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21496 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21511 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21530 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21551 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21601 | 10 | — | 0290-3d-plot-1.js |
| labText | 21612 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21615 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21616 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21627 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21642 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21647 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21666 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21681 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21710 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21712 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21714 | 1 | — | 0290-3d-plot-1.js |
| digits | 21716 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21726 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21730 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21737 | 29 | — | 0290-3d-plot-1.js |
| digText | 21767 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21776 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21778 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21780 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21784 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21796 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21876 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21885 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21901 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21908 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22081 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22108 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22137 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22158 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22170 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22183 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22196 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22254 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22257 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22286 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22364 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22395 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22436 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22481 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22488 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22494 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22503 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22508 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22514 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22515 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22516 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22520 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22521 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22522 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22530 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22582 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22606 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22663 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22693 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22726 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22750 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22757 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22816 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22823 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23034 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23053 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23096 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23099 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23100 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23102 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23106 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23112 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23227 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23276 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23296 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23431 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23444 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23501 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23622 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23787 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23830 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24031 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24052 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24054 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24065 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24084 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24115 | 1 | — | 0310-3d-plot-3.js |
| pp | 24117 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24120 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24127 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24137 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24144 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24182 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24222 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24230 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24237 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24267 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24269 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24276 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24293 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24307 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24382 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24497 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24567 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24596 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24649 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24674 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24733 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24745 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24997 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25001 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25788 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25801 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25822 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25853 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26073 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26074 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26076 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26085 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26086 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26088 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26091 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26092 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26098 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26109 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26110 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26123 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26156 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26170 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26190 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26213 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26237 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26257 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26274 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26279 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26285 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26299 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26300 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26317 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26343 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26357 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26381 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26394 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26421 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26965 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26971 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26975 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26976 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26977 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26983 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27002 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27060 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27064 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27070 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27078 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27091 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27296 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27353 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27356 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27359 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27360 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27361 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27387 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27394 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27406 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27415 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27435 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27458 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27464 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27468 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27487 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27525 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27569 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27603 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27605 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27606 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27612 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27614 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27626 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27639 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27651 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27662 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27681 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27694 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27716 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27723 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27735 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27740 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27785 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27813 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27828 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27876 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28124 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28149 | 14 | — | 0380-user-definitions.js |
| noteNames | 28164 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28183 | 8 | — | 0380-user-definitions.js |
| noArgument | 28192 | 1 | — | 0380-user-definitions.js |
| savedForm | 28194 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28199 | 30 | — | 0380-user-definitions.js |
| renameDef | 28233 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28244 | 5 | — | 0380-user-definitions.js |
| defsNow | 28282 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28288 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28304 | 1 | — | 0380-user-definitions.js |
| openDefs | 28305 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28460 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28468 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28487 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28515 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28525 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28526 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28535 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28546 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28556 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28600 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28621 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28633 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28646 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28659 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28660 | 28 | — | 0400-history-search-selection.js |
| selKey | 28693 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28694 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28718 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28743 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28751 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28780 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28787 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28801 | 15 | — | 0400-history-search-selection.js |
| selMore | 28816 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28889 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28894 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28906 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28907 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28923 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28932 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28962 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28976 | 7 | — | 0410-memory-keys.js |
| showMemory | 28983 | 12 | — | 0410-memory-keys.js |
| memOp | 29001 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29021 | 1 | — | 0410-memory-keys.js |
| memRecall | 29030 | 3 | — | 0410-memory-keys.js |
| memAdd | 29035 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29105 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29120 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29137 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29142 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29159 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29169 | 5 | — | 0420-what-is-new.js |
| CARDS | 29176 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29184 | 5 | — | 0420-what-is-new.js |
| closeNews | 29191 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29192 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29236 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29259 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29260 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29263 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29274 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29276 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29304 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29310 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29318 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29323 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29332 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29382 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29384 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29400 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29410 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29420 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29428 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29430 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29451 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29473 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29491 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29500 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29517 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29520 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29526 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29535 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29545 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29556 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29581 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29585 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29592 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29613 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29614 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29628 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29634 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29640 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29655 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29759 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29766 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29794 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29800 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29809 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29816 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29823 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29829 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29834 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29839 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29840 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29841 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29850 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29855 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29866 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29873 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29897 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29900 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29917 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29948 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29958 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29963 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29966 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29969 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29973 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29984 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30003 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30225 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30242 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30244 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30252 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30256 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30263 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30272 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30279 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30286 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30309 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30310 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30314 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30326 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30340 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30402 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30435 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30522 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30535 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30572 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30574 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30576 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30579 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30586 | 1 | — | 0440-everyday-calculations.js |
| grown | 30589 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30591 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30670 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30672 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30711 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30718 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30720 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30721 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30723 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30723 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30725 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30727 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30730 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30734 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30734 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30736 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30737 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30738 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30740 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30742 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30755 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30759 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30760 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30764 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30823 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30833 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30843 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30941 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31015 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31064 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31141 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31185 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31195 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31255 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31262 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31264 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31284 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31285 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31286 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31288 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31291 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31292 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31338 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31353 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31357 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31363 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31369 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31416 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31432 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31434 | 5 | — | 0460-statistics-1.js |
| statNum | 31440 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31455 | 5 | — | 0460-statistics-1.js |
| statVal | 31464 | 4 | — | 0460-statistics-1.js |
| statPlain | 31476 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31487 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31499 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31511 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31524 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31531 | 4 | — | 0460-statistics-1.js |
| statMedian | 31541 | 1 | — | 0460-statistics-1.js |
| statSum | 31545 | 5 | — | 0460-statistics-1.js |
| statOne | 31551 | 17 | — | 0460-statistics-1.js |
| allSame | 31571 | 1 | — | 0460-statistics-1.js |
| statLine | 31574 | 17 | — | 0460-statistics-1.js |
| statR2 | 31593 | 10 | — | 0460-statistics-1.js |
| statModels | 31604 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31721 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31735 | 1 | — | 0460-statistics-1.js |
| notePut | 31736 | 1 | — | 0460-statistics-1.js |
| noteSum | 31737 | 1 | — | 0460-statistics-1.js |
| cellPut | 31740 | 1 | — | 0460-statistics-1.js |
| cellSum | 31741 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31742 | 21 | — | 0460-statistics-1.js |
| slipKey | 31791 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31793 | 155 | — | 0460-statistics-1.js |
| importDecode | 31965 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31983 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32004 | 7 | — | 0460-statistics-1.js |
| importParse | 32012 | 33 | — | 0460-statistics-1.js |
| importFailText | 32045 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32059 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32074 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32150 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32174 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32180 | 2 | — | 0460-statistics-1.js |
| noteWord | 32184 | 1 | — | 0460-statistics-1.js |
| noteUses | 32186 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32200 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32890 | 9 | — | 0470-statistics-2.js |
| DISTS | 32900 | 7 | — | 0470-statistics-2.js |
| distCheck | 32909 | 7 | — | 0470-statistics-2.js |
| distPdf | 32917 | 14 | — | 0470-statistics-2.js |
| distMoments | 32952 | 7 | — | 0470-statistics-2.js |
| distRange | 32959 | 8 | — | 0470-statistics-2.js |
| distExpr | 32973 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32988 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33008 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33051 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33079 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33095 | 8 | — | 0470-statistics-2.js |
| tickNum | 33103 | 1 | — | 0470-statistics-2.js |
| binStep | 33107 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33118 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33120 | 1 | — | 0470-statistics-2.js |
| statsNow | 33126 | 1 | — | 0470-statistics-2.js |
| statsWith | 33133 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33145 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33168 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33182 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33936 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33942 | 5 | — | 0470-statistics-2.js |
| unitKind | 33960 | 1 | — | 0470-statistics-2.js |
| convUnits | 33963 | 1 | — | 0470-statistics-2.js |
| unitShort | 33965 | 1 | — | 0470-statistics-2.js |
| unitName | 33967 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33969 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33970 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33972 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33974 | 4 | — | 0470-statistics-2.js |
| plainText | 33984 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33986 | 6 | — | 0470-statistics-2.js |
| currencySign | 33993 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34000 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34006 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34008 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34011 | 1 | — | 0470-statistics-2.js |
| unitParts | 34013 | 13 | — | 0470-statistics-2.js |
| unitWords | 34027 | 1 | — | 0470-statistics-2.js |
| unitFind | 34029 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34051 | 33 | — | 0470-statistics-2.js |
| openConverter | 34086 | 5 | — | 0470-statistics-2.js |
| convertPane | 34098 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34105 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34567 | 6 | — | 0480-tools-1.js |
| toolTexts | 34578 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34591 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34600 | 4 | — | 0480-tools-1.js |
| toolMoment | 34609 | 1 | — | 0480-tools-1.js |
| toolCopy | 34610 | 1 | — | 0480-tools-1.js |
| toolKeep | 34611 | 1 | — | 0480-tools-1.js |
| toolMemo | 34613 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34614 | 1 | — | 0480-tools-1.js |
| itApi | 34615 | 8 | — | 0480-tools-1.js |
| loadCAD | 34624 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34630 | 4 | — | 0480-tools-1.js |
| cadApi | 34634 | 12 | — | 0480-tools-1.js |
| openCAD | 34646 | 4 | — | 0480-tools-1.js |
| pickCad | 34652 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34677 | 8 | — | 0480-tools-1.js |
| cadArrived | 34685 | 26 | — | 0480-tools-1.js |
| loadAR | 34712 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34715 | 4 | — | 0480-tools-1.js |
| arApi | 34721 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34728 | 3 | — | 0480-tools-1.js |
| loadTech | 34734 | 4 | — | 0480-tools-1.js |
| jsonOf | 34738 | 1 | — | 0480-tools-1.js |
| techApi | 34739 | 23 | — | 0480-tools-1.js |
| openTech | 34762 | 3 | — | 0480-tools-1.js |
| openToolLine | 34766 | 1 | — | 0480-tools-1.js |
| itKindOf | 34771 | 17 | — | 0480-tools-1.js |
| itWork | 34788 | 4 | — | 0480-tools-1.js |
| itPreview | 34793 | 8 | — | 0480-tools-1.js |
| itCommit | 34802 | 13 | — | 0480-tools-1.js |
| updateItBand | 34818 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34834 | 3 | — | 0480-tools-1.js |
| useTool | 34837 | 12 | — | 0480-tools-1.js |
| toolRow | 34849 | 5 | — | 0480-tools-1.js |
| openTools | 34855 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34923 | 2 | — | 0480-tools-1.js |
| PV | 34926 | 23 | — | 0480-tools-1.js |
| PHYS | 34951 | 146 | — | 0480-tools-1.js |
| typedSig | 35099 | 8 | — | 0480-tools-1.js |
| sigRound | 35111 | 17 | — | 0480-tools-1.js |
| unitShow | 35129 | 1 | — | 0480-tools-1.js |
| supNum | 35130 | 1 | — | 0480-tools-1.js |
| unitDim | 35133 | 8 | — | 0480-tools-1.js |
| closedExpr | 35144 | 1 | — | 0480-tools-1.js |
| physValue | 35145 | 16 | — | 0480-tools-1.js |
| physParse | 35162 | 6 | — | 0480-tools-1.js |
| physAsk | 35181 | 1 | — | 0480-tools-1.js |
| physGate | 35183 | 21 | — | 0480-tools-1.js |
| physSolve | 35204 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35256 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35453 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35454 | 1 | — | 0480-tools-1.js |
| prRng | 35457 | 5 | — | 0480-tools-1.js |
| prGcd | 35462 | 1 | — | 0480-tools-1.js |
| prQ | 35463 | 1 | — | 0480-tools-1.js |
| prQtext | 35464 | 1 | — | 0480-tools-1.js |
| prPoly | 35467 | 9 | — | 0480-tools-1.js |
| prMake | 35477 | 75 | — | 0480-tools-1.js |
| prSteps | 35553 | 1 | — | 0480-tools-1.js |
| prAsk | 35554 | 6 | — | 0480-tools-1.js |
| prAnswer | 35561 | 8 | — | 0480-tools-1.js |
| prParts | 35570 | 7 | — | 0480-tools-1.js |
| prJudge | 35578 | 23 | — | 0480-tools-1.js |
| prHint | 35602 | 11 | — | 0480-tools-1.js |
| prRedo | 35613 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35614 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35615 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35619 | 2 | — | 0480-tools-1.js |
| prIsIT | 35621 | 1 | — | 0480-tools-1.js |
| prSub | 35622 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35623 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35624 | 76 | — | 0480-tools-1.js |
| prAskIT | 35700 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35726 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35738 | 18 | — | 0480-tools-1.js |
| prHintIT | 35757 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35785 | 32 | — | 0480-tools-1.js |
| itGoName | 35933 | 6 | — | 0490-tools-2.js |
| itGo | 35939 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35944 | 23 | — | 0490-tools-2.js |
| openITIndex | 35967 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35981 | 13 | — | 0490-tools-2.js |
| prPrint | 35994 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36004 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36114 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36198 | 1 | — | 0490-tools-2.js |
| cardOf | 36207 | 1 | — | 0490-tools-2.js |
| levelName | 36208 | 1 | — | 0490-tools-2.js |
| openLearn | 36209 | 31 | — | 0490-tools-2.js |
| cardGraph | 36241 | 37 | — | 0490-tools-2.js |
| cardExample | 36282 | 18 | — | 0490-tools-2.js |
| cardSection | 36300 | 1 | — | 0490-tools-2.js |
| symLearned | 36317 | 1 | — | 0490-tools-2.js |
| symDictInto | 36318 | 25 | — | 0490-tools-2.js |
| symExample | 36347 | 7 | — | 0490-tools-2.js |
| symSlider | 36355 | 28 | — | 0490-tools-2.js |
| openSymCard | 36384 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36411 | 33 | — | 0490-tools-2.js |
| openCard | 36445 | 35 | — | 0490-tools-2.js |
| autoArgs | 36481 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36482 | 27 | — | 0490-tools-2.js |
| keyWhere | 36513 | 8 | — | 0490-tools-2.js |
| howShown | 36521 | 1 | — | 0490-tools-2.js |
| howGo | 36522 | 1 | — | 0490-tools-2.js |
| howRow | 36523 | 9 | — | 0490-tools-2.js |
| cardForLine | 36533 | 24 | — | 0490-tools-2.js |
| cardKeys | 36558 | 1 | — | 0490-tools-2.js |
| cardHow | 36563 | 7 | — | 0490-tools-2.js |
| lsE | 36571 | 1 | — | 0490-tools-2.js |
| lsS | 36572 | 1 | — | 0490-tools-2.js |
| ownText | 36574 | 1 | — | 0490-tools-2.js |
| lessonFill | 36585 | 10 | — | 0490-tools-2.js |
| prHow | 36597 | 1 | — | 0490-tools-2.js |
| unitSheet | 36600 | 10 | — | 0490-tools-2.js |
| newestLine | 36613 | 1 | — | 0490-tools-2.js |
| openToolId | 36614 | 1 | — | 0490-tools-2.js |
| open3dTry | 36623 | 7 | — | 0490-tools-2.js |
| needLine | 36630 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36631 | 36 | — | 0490-tools-2.js |
| openAppCard | 36667 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36686 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36691 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36699 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36711 | 8 | — | 0500-lists.js |
| openLists | 36719 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36743 | 2 | — | 0510-result-actions.js |
| copyActs | 36745 | 1 | — | 0510-result-actions.js |
| valueSheet | 36746 | 6 | — | 0510-result-actions.js |
| resultSheet | 36760 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36773 | 7 | — | 0510-result-actions.js |
| keepResult | 36788 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36798 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36974 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37182 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37224 | 1 | — | 0520-settings.js |
| updateChips | 37225 | 12 | — | 0520-settings.js |
| fitBar | 37245 | 6 | — | 0520-settings.js |
| fitEntry | 37270 | 28 | — | 0520-settings.js |
| fieldInSight | 37300 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37310 | 10 | — | 0520-settings.js |
| precisionOther | 37321 | 6 | — | 0520-settings.js |
| cycle | 37327 | 7 | — | 0520-settings.js |
| quickNow | 37338 | 1 | — | 0520-settings.js |
| quickSheet | 37339 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37361 | 6 | — | 0520-settings.js |
| saveSettings | 37372 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37390 | 5 | — | 0530-about.js |
| shareApp | 37396 | 6 | — | 0530-about.js |
| sendFeedback | 37404 | 9 | — | 0530-about.js |
| openAbout | 37413 | 53 | — | 0530-about.js |
| loadLicenses | 37467 | 10 | — | 0530-about.js |
| openLicenses | 37477 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37506 | 1 | — | 0540-pro.js |
| proPrompt | 37512 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37549 | 5 | — | 0540-pro.js |
| openTerms | 37557 | 1 | — | 0540-pro.js |
| cautionLine | 37563 | 4 | — | 0540-pro.js |
| joinSentences | 37568 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37573 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37585 | 1 | — | 0540-pro.js |
| PRO_LINE | 37587 | 24 | — | 0540-pro.js |
| PRO_INFO | 37612 | 32 | — | 0540-pro.js |
| proFeatures | 37648 | 7 | — | 0540-pro.js |
| proIco | 37678 | 6 | — | 0540-pro.js |
| freeFeatures | 37685 | 6 | — | 0540-pro.js |
| openPro | 37691 | 7 | — | 0540-pro.js |
| proStrip | 37702 | 18 | — | 0540-pro.js |
| fillPro | 37720 | 78 | — | 0540-pro.js |
| buyPro | 37798 | 4 | — | 0540-pro.js |
| restorePro | 37802 | 5 | — | 0540-pro.js |
| proChanged | 37808 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37824 | 30 | — | 0550-export.js |
| plainNumber | 37859 | 4 | — | 0550-export.js |
| clearHistImport | 37871 | 4 | histImport | 0550-export.js |
| importHistory | 37875 | 6 | histImport | 0550-export.js |
| csvContext | 37896 | 6 | — | 0550-export.js |
| readContext | 37902 | 13 | — | 0550-export.js |
| mapSnapshot | 37915 | 1 | — | 0550-export.js |
| fitFormOk | 37920 | 1 | — | 0550-export.js |
| histArith | 37921 | 1 | — | 0550-export.js |
| histValueOk | 37922 | 1 | — | 0550-export.js |
| saysExact | 37925 | 1 | — | 0550-export.js |
| keptValueOk | 37926 | 1 | — | 0550-export.js |
| histDec | 37934 | 1 | — | 0550-export.js |
| histKindCell | 37942 | 1 | — | 0550-export.js |
| histValueCell | 37950 | 1 | — | 0550-export.js |
| histSolFits | 37953 | 9 | — | 0550-export.js |
| histValueFits | 37965 | 21 | — | 0550-export.js |
| histToolFromFile | 37990 | 15 | — | 0550-export.js |
| exprForm | 38009 | 1 | — | 0550-export.js |
| histKeyExpr | 38010 | 1 | — | 0550-export.js |
| histFromComma | 38012 | 7 | — | 0550-export.js |
| histFromFile | 38023 | 6 | — | 0550-export.js |
| histExprFromFile | 38032 | 4 | — | 0550-export.js |
| histMinute | 38038 | 1 | — | 0550-export.js |
| histFileSame | 38051 | 23 | — | 0550-export.js |
| histAnswerKey | 38077 | 6 | — | 0550-export.js |
| histSameLine | 38086 | 2 | — | 0550-export.js |
| renumberRead | 38092 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38107 | 6 | — | 0550-export.js |
| parseHistoryFile | 38114 | 98 | — | 0550-export.js |
| histCsvKey | 38237 | 1 | — | 0550-export.js |
| readHistoryFile | 38246 | 85 | histPinned | 0550-export.js |
| historyFileText | 38335 | 1 | — | 0550-export.js |
| exportHistory | 38338 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38362 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38367 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38375 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38385 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38391 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38400 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38418 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38448 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38471 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38483 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38494 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38532 | 7 | — | 0570-back-pause.js |
| resetKeys | 38543 | 5 | — | 0570-back-pause.js |
| resetSheet | 38548 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38573 | 12 | — | 0570-back-pause.js |
| undoReady | 38587 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38591 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38593 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38596 | 7 | — | 0570-back-pause.js |
| resetAll | 38603 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38633 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38642 | 23 | — | 0570-back-pause.js |
| defsOf | 38665 | 1 | — | 0570-back-pause.js |
| namesGone | 38667 | 10 | — | 0570-back-pause.js |
| putBackLater | 38680 | 7 | — | 0570-back-pause.js |
| lostSheet | 38689 | 10 | — | 0570-back-pause.js |
| resetUndo | 38699 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38760 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38769 | 4 | — | 0570-back-pause.js |
| plainObj | 38773 | 1 | — | 0570-back-pause.js |
| keptInner | 38775 | 1 | — | 0570-back-pause.js |
| nameOk | 38777 | 1 | — | 0570-back-pause.js |
| textOk | 38778 | 1 | — | 0570-back-pause.js |
| defVarOk | 38779 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38780 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38783 | 2 | — | 0570-back-pause.js |
| backupValue | 38786 | 57 | — | 0570-back-pause.js |
| backupCheck | 38846 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38895 | 4 | — | 0570-back-pause.js |
| utf8Size | 38920 | 10 | — | 0570-back-pause.js |
| megabytes | 38930 | 1 | — | 0570-back-pause.js |
| groupedInt | 38931 | 1 | — | 0570-back-pause.js |
| backupOver | 38933 | 35 | — | 0570-back-pause.js |
| backupData | 38969 | 24 | — | 0570-back-pause.js |
| backupExport | 38993 | 31 | — | 0570-back-pause.js |
| backupSaved | 39025 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39039 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39057 | 13 | — | 0570-back-pause.js |
| backupArrived | 39071 | 7 | — | 0570-back-pause.js |
| backupSheet | 39079 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39109 | 1 | — | 0570-back-pause.js |
| defineEach | 39111 | 13 | — | 0570-back-pause.js |
| backupApply | 39124 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39175 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39176 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39209 | 3 | — | 0580-boot.js |
| activeSkin | 39212 | 1 | — | 0580-boot.js |
| skinFace | 39214 | 6 | — | 0580-boot.js |
| openSettingAt | 39221 | 8 | — | 0580-boot.js |
| openThemes | 39230 | 5 | — | 0580-boot.js |
| closeSkinTip | 39240 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39241 | 21 | skinTip | 0580-boot.js |
| tellBars | 39265 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39275 | 7 | — | 0580-boot.js |
| addKeyHint | 39283 | 4 | — | 0580-boot.js |
| syncKeyHints | 39287 | 6 | — | 0580-boot.js |
| fitKeyHints | 39295 | 13 | — | 0580-boot.js |
| applyTheme | 39309 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39340 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39365 | 19 | — | 0580-boot.js |
| chooseLanguage | 39387 | 5 | — | 0580-boot.js |
| langAutoLabel | 39393 | 5 | — | 0580-boot.js |
| langAutoNote | 39398 | 1 | — | 0580-boot.js |
| setLanguage | 39399 | 27 | — | 0580-boot.js |
| laterScript | 39455 | 23 | — | 0580-boot.js |
| holdTaps | 39480 | 18 | — | 0580-boot.js |
| readKatex | 39499 | 19 | — | 0580-boot.js |
| afterStart | 39519 | 1 | — | 0580-boot.js |
| boot | 39520 | 34 | — | 0580-boot.js |
| startEngine | 39556 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39558 | 46 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39604 | 7 | — | 0580-boot.js |
