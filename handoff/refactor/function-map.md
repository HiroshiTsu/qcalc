# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,645、ページの関数の一番上の関数 1,818、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25002 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33190 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32208 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26422 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5939 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34113 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24746 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27877 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30011 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15072 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36982 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18454 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27092 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23831 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9926 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21137 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35264 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22824 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21909 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18677 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12450 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23623 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31801 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28313 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19241 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34959 | 146 | tools | 0480-tools-1.js |
| revShells | 17933 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18197 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5235 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15776 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12620 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1939 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2934 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1760 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11668 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1946 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2439 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28494 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9034 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2901 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28607 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32080 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1943 | 61 | 2 | keepLine, releaseKept |
| histSel | 1920 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1948 | 8 | 2 | liveCell, liveCellOff |
| page | 2230 | 8 | 2 | setPage, settingsChanged |
| sugData | 13812 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1922 | 5 | 2 | memAdd, memOp |
| backupTip | 39182 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1920 | 4 | 2 | closeNews, showNews |
| fromBand | 1949 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5861 | 4 | 2 | commit, commitWork |
| stopping | 5861 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39247 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1920 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1948 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2019 | 2 | 2 | autoFold, foldKeys |
| refitT | 909 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 995 | 1 | 2 | openSettings, saveSettings |
| livePending | 1947 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3717 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5861 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13133 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13812 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37876 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38490 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29427 | 4 | 1 | digitsMark |
| histReveal | 1952 | 3 | 1 | revealHistLine |
| pinch | 2079 | 3 | 1 | bindPinch |
| engineName | 37388 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1947 | 2 | 1 | showPreview |
| progEl | 2611 | 2 | 1 | progBand |
| rpnEl | 2811 | 2 | 1 | rpnPaint |
| previewTimer | 3717 | 2 | 1 | exprChanged |
| busyTimer | 5861 | 2 | 1 | commitWork |
| flashTimer | 6232 | 2 | 1 | flashRecorded |
| iRad | 16187 | 2 | 1 | computeCurveSolid |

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
| endsOfEach | 8516 | 1 | — | 0120-giac-3.js |
| farFrom | 8518 | 8 | — | 0120-giac-3.js |
| halfUlp | 8527 | 1 | — | 0120-giac-3.js |
| keptValue | 8535 | 11 | — | 0120-giac-3.js |
| applyUnc | 8548 | 1 | — | 0120-giac-3.js |
| settlePM | 8553 | 1 | — | 0120-giac-3.js |
| settleUnc | 8558 | 24 | — | 0120-giac-3.js |
| pmRight | 8599 | 1 | — | 0120-giac-3.js |
| lossKind | 8600 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8615 | 1 | — | 0120-giac-3.js |
| lossFound | 8619 | 18 | — | 0120-giac-3.js |
| settleLoss | 8639 | 35 | — | 0120-giac-3.js |
| lossPreview | 8676 | 6 | — | 0120-giac-3.js |
| decParts | 8684 | 1 | — | 0120-giac-3.js |
| sigDigits | 8686 | 1 | — | 0120-giac-3.js |
| roundSig | 8688 | 1 | — | 0120-giac-3.js |
| decAgree | 8690 | 1 | — | 0120-giac-3.js |
| curPrecision | 8692 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8696 | 1 | — | 0120-giac-3.js |
| ansBack | 8712 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8729 | 1 | — | 0120-giac-3.js |
| bigGet | 8735 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8738 | 1 | — | 0120-giac-3.js |
| bigTried | 8739 | 1 | — | 0120-giac-3.js |
| hpGet | 8740 | 1 | — | 0120-giac-3.js |
| selUnc | 8744 | 5 | — | 0120-giac-3.js |
| lineUsable | 8750 | 1 | — | 0120-giac-3.js |
| refApprox | 8752 | 7 | — | 0120-giac-3.js |
| refineRefs | 8763 | 36 | — | 0120-giac-3.js |
| askExact | 8809 | 8 | — | 0120-giac-3.js |
| askValue | 8817 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8833 | 23 | — | 0120-giac-3.js |
| knowSure | 8858 | 26 | — | 0120-giac-3.js |
| sureRefs | 8885 | 6 | — | 0120-giac-3.js |
| lineAgain | 8896 | 1 | — | 0120-giac-3.js |
| ungrouped | 8897 | 1 | — | 0120-giac-3.js |
| bigExact | 8898 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8939 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8951 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8957 | 4 | — | 0120-giac-3.js |
| insertResult | 8962 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 9001 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9010 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9012 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9018 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9019 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9027 | 1 | — | 0120-giac-3.js |
| renderHistory | 9035 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9074 | 6 | — | 0120-giac-3.js |
| drawOlder | 9080 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9098 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9102 | 12 | — | 0120-giac-3.js |
| historyItem | 9115 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9178 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9204 | 16 | — | 0120-giac-3.js |
| oneItems | 9227 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9228 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9229 | 11 | — | 0120-giac-3.js |
| oneLines | 9240 | 14 | — | 0120-giac-3.js |
| edgeFade | 9256 | 6 | — | 0120-giac-3.js |
| fadeSel | 9266 | 1 | — | 0120-giac-3.js |
| fadesIn | 9267 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9280 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9293 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9324 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9376 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9377 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9385 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9420 | 1 | — | 0120-giac-3.js |
| historyMenu | 9421 | 93 | — | 0120-giac-3.js |
| functionOfX | 9516 | 8 | — | 0120-giac-3.js |
| outerParens | 9525 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9540 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9599 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9609 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9621 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9636 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9641 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9654 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9656 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9669 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9672 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9693 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9699 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9700 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9707 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9737 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9738 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9742 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9760 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9878 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9926 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10117 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10179 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10214 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10235 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11349 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11363 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11366 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11372 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11373 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11390 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11394 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11395 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11407 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11417 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11479 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11519 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11652 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11694 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11701 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11702 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11714 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11715 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11716 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11717 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11723 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11749 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11763 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11770 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11786 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11855 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11897 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11906 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11915 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11924 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11934 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11950 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11958 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11964 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11980 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11985 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11997 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11998 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12000 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12003 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12009 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12022 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12023 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12025 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12032 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12053 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12064 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12075 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12096 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12106 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12116 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12123 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12131 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12132 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12181 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12185 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12195 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12244 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12262 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12263 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12264 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12265 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12268 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12273 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12280 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12283 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12296 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12298 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12309 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12317 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12345 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12347 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12361 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12377 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12411 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12425 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12432 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12433 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12445 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12450 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12612 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12622 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12640 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12649 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12670 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12676 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12697 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12703 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12713 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12728 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12761 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12766 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12805 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12835 | 4 | — | 0150-a-line-of-the.js |
| layers | 12839 | 17 | — | 0150-a-line-of-the.js |
| panel | 12858 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12903 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12978 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13009 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13026 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13077 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13107 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13134 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13139 | 14 | — | 0160-examples.js |
| runStarter | 13153 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13163 | 1 | — | 0160-examples.js |
| useExample | 13305 | 4 | — | 0160-examples.js |
| openExamples | 13309 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13345 | 8 | — | 0170-catalogs.js |
| readCatalog | 13360 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13426 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13434 | 7 | — | 0170-catalogs.js |
| catName | 13482 | 1 | — | 0170-catalogs.js |
| openCatalog | 13652 | 67 | — | 0170-catalogs.js |
| localName | 13724 | 8 | — | 0170-catalogs.js |
| catalogRow | 13732 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13772 | 6 | — | 0170-catalogs.js |
| argSep | 13780 | 1 | — | 0170-catalogs.js |
| syntaxText | 13781 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13792 | 4 | — | 0170-catalogs.js |
| useItem | 13796 | 5 | — | 0170-catalogs.js |
| unitText | 13839 | 5 | — | 0170-catalogs.js |
| loadSugData | 13844 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13851 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13879 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13895 | 15 | — | 0170-catalogs.js |
| unitsIn | 13912 | 14 | — | 0170-catalogs.js |
| unitNote | 13926 | 1 | — | 0170-catalogs.js |
| conversionChips | 13966 | 13 | — | 0170-catalogs.js |
| nameChips | 13981 | 40 | — | 0170-catalogs.js |
| unitCategory | 14022 | 4 | — | 0170-catalogs.js |
| showSuggest | 14026 | 11 | — | 0170-catalogs.js |
| applySuggest | 14038 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14065 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14107 | 62 | — | 0170-catalogs.js |
| argContext | 14175 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14193 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14230 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14262 | 1 | — | 0180-plot.js |
| topParts | 14264 | 12 | — | 0180-plot.js |
| topEquals | 14277 | 9 | — | 0180-plot.js |
| polarText | 14287 | 1 | — | 0180-plot.js |
| lineItems | 14289 | 28 | — | 0180-plot.js |
| equal2dKey | 14321 | 1 | — | 0180-plot.js |
| equal2dFor | 14322 | 9 | — | 0180-plot.js |
| plotItems | 14331 | 7 | — | 0180-plot.js |
| itemDefines | 14341 | 1 | — | 0180-plot.js |
| boxKind | 14356 | 1 | — | 0180-plot.js |
| tRange | 14358 | 1 | — | 0180-plot.js |
| sampleCurve | 14360 | 28 | — | 0180-plot.js |
| marchCells | 14390 | 48 | — | 0180-plot.js |
| gridAxis | 14438 | 1 | — | 0180-plot.js |
| computeImplicit | 14440 | 50 | — | 0180-plot.js |
| implicitWindow | 14491 | 8 | — | 0180-plot.js |
| shownExpr | 14502 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14514 | 1 | — | 0190-sliders.js |
| fkLetters | 14517 | 4 | — | 0190-sliders.js |
| sliderLetters | 14521 | 10 | — | 0190-sliders.js |
| withSliders | 14532 | 4 | — | 0190-sliders.js |
| sliderOf | 14539 | 9 | — | 0190-sliders.js |
| sliderSet | 14548 | 5 | — | 0190-sliders.js |
| sliderValues | 14553 | 5 | — | 0190-sliders.js |
| sliderShown | 14558 | 1 | — | 0190-sliders.js |
| sliderBox | 14561 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14689 | 22 | — | 0190-sliders.js |
| sliderGif | 14713 | 39 | — | 0190-sliders.js |
| frameWithBand | 14753 | 12 | — | 0190-sliders.js |
| closedCurve | 14767 | 6 | — | 0190-sliders.js |
| selfCrossings | 14779 | 35 | — | 0190-sliders.js |
| crossesItself | 14814 | 40 | — | 0190-sliders.js |
| polarCover | 14863 | 42 | — | 0190-sliders.js |
| overlapShare | 14905 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14945 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14976 | 1 | — | 0190-sliders.js |
| curveValue | 14977 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14998 | 23 | — | 0190-sliders.js |
| computeCurves | 15021 | 12 | — | 0190-sliders.js |
| curvesBox | 15034 | 8 | — | 0190-sliders.js |
| drawCurves | 15042 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15062 | 10 | — | 0190-sliders.js |
| openPlot | 15072 | 213 | — | 0190-sliders.js |
| openPlotWith | 15293 | 30 | — | 0190-sliders.js |
| askEngine | 15328 | 4 | — | 0190-sliders.js |
| askNumber | 15337 | 4 | — | 0190-sliders.js |
| askText | 15343 | 1 | — | 0190-sliders.js |
| withoutC | 15347 | 8 | — | 0190-sliders.js |
| applyPending | 15356 | 45 | — | 0190-sliders.js |
| compute | 15401 | 98 | — | 0190-sliders.js |
| autoView | 15499 | 50 | — | 0190-sliders.js |
| ctlRoom | 15550 | 4 | — | 0190-sliders.js |
| withoutRoom | 15555 | 5 | — | 0190-sliders.js |
| gifRoom | 15561 | 5 | — | 0190-sliders.js |
| niceStep | 15566 | 6 | — | 0190-sliders.js |
| fmt | 15573 | 7 | — | 0190-sliders.js |
| gridValues | 15582 | 8 | — | 0190-sliders.js |
| viewOk | 15591 | 4 | — | 0190-sliders.js |
| draw | 15595 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15706 | 27 | — | 0190-sliders.js |
| shortValue | 15735 | 10 | — | 0190-sliders.js |
| zoom | 15745 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15776 | 134 | — | 0190-sliders.js |
| showPoint | 15910 | 22 | — | 0190-sliders.js |
| setItems | 15933 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15965 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16013 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16014 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16019 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16035 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16039 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16040 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16055 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16084 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16098 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16123 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16185 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16190 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16191 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16193 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16197 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16209 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16223 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16229 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16238 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16264 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16282 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16306 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16318 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16327 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16330 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16332 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16340 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16360 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16383 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16391 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16393 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16407 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16433 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16435 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16441 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16463 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16465 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16485 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16508 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16514 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16521 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16543 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16574 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16580 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16590 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16622 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16642 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16644 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16654 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16672 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16680 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16687 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16704 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16716 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16729 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16731 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16736 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16742 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16743 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16745 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16746 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16753 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16763 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16771 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16823 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16844 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16849 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16857 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16872 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16904 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16973 | 65 | — | 0230-area.js |
| syncAreaBox | 17039 | 8 | — | 0230-area.js |
| setAreaOpen | 17049 | 11 | — | 0230-area.js |
| revToggled | 17062 | 11 | — | 0230-area.js |
| revFailed | 17081 | 6 | — | 0230-area.js |
| revLit | 17087 | 1 | — | 0230-area.js |
| revTo3d | 17088 | 25 | — | 0230-area.js |
| revHint | 17115 | 13 | — | 0230-area.js |
| revReady | 17130 | 7 | — | 0230-area.js |
| buildShapes | 17141 | 27 | — | 0230-area.js |
| buildShapes2d | 17168 | 1 | — | 0230-area.js |
| drawShape2d | 17171 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17183 | 23 | — | 0230-area.js |
| areaG | 17206 | 1 | — | 0230-area.js |
| areaTyped | 17210 | 1 | — | 0230-area.js |
| areaPairChanged | 17211 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17283 | 16 | — | 0230-area.js |
| findCrossings | 17303 | 44 | — | 0230-area.js |
| crossingsOver | 17350 | 12 | — | 0230-area.js |
| short | 17363 | 1 | — | 0230-area.js |
| splitRoots | 17365 | 8 | — | 0230-area.js |
| computeArea | 17376 | 12 | — | 0230-area.js |
| areaNotDrawn | 17389 | 10 | — | 0230-area.js |
| areaKey | 17400 | 4 | — | 0230-area.js |
| showAreaMode | 17404 | 7 | — | 0230-area.js |
| setAreaMode | 17411 | 11 | — | 0230-area.js |
| revealArea | 17423 | 9 | — | 0230-area.js |
| computeAreaOnly | 17433 | 95 | — | 0230-area.js |
| seriesY | 17530 | 11 | — | 0230-area.js |
| drawArea | 17541 | 88 | — | 0230-area.js |
| fmtK | 17630 | 5 | — | 0230-area.js |
| revState | 17636 | 4 | — | 0230-area.js |
| revUndoable | 17640 | 12 | — | 0230-area.js |
| revRestore | 17652 | 7 | — | 0230-area.js |
| revOpen | 17660 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17679 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17680 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17682 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17687 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17699 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17702 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17715 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17730 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17779 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17786 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17793 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17804 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17827 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17848 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17862 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17872 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17876 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17931 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17933 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18079 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18106 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18197 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18343 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18375 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18388 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18404 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18405 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18407 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18419 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18432 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18439 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18443 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18454 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18660 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18677 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18843 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18861 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18864 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18888 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18908 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18915 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18940 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18953 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19019 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19132 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19167 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19180 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19210 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19232 | 1 | — | 0260-volume.js |
| shapeTo3d | 19234 | 7 | — | 0260-volume.js |
| buildVolume3d | 19241 | 146 | — | 0260-volume.js |
| volumeAuto | 19389 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19401 | 7 | — | 0260-volume.js |
| drawSphere | 19410 | 26 | — | 0260-volume.js |
| clearVolume | 19437 | 8 | — | 0260-volume.js |
| setVolumeShade | 19447 | 15 | — | 0260-volume.js |
| solidNow | 19470 | 7 | — | 0260-volume.js |
| showSolidValues | 19477 | 17 | — | 0260-volume.js |
| solidRefresh | 19495 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19500 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19507 | 30 | — | 0260-volume.js |
| volumeSetup | 19538 | 10 | — | 0260-volume.js |
| realRegion | 19558 | 10 | — | 0260-volume.js |
| findRealRegion | 19568 | 58 | — | 0260-volume.js |
| signChanges | 19627 | 9 | — | 0260-volume.js |
| polar | 19636 | 1 | — | 0260-volume.js |
| regionExpr | 19639 | 6 | — | 0260-volume.js |
| regionNumeric | 19647 | 10 | — | 0260-volume.js |
| regionDigits | 19658 | 1 | — | 0260-volume.js |
| regionExact | 19664 | 1 | — | 0260-volume.js |
| regionIntegral | 19667 | 8 | — | 0260-volume.js |
| aboutValue | 19676 | 1 | — | 0260-volume.js |
| computeVolume | 19679 | 32 | — | 0260-volume.js |
| encOffer | 19714 | 9 | — | 0260-volume.js |
| computeSurface | 19725 | 71 | — | 0260-volume.js |
| encD | 19819 | 1 | — | 0260-volume.js |
| encGrid | 19821 | 5 | — | 0260-volume.js |
| encParts | 19827 | 22 | — | 0260-volume.js |
| encEdge | 19851 | 14 | — | 0260-volume.js |
| nearSimples | 19866 | 12 | — | 0260-volume.js |
| nearSimple | 19878 | 1 | — | 0260-volume.js |
| shiftSq | 19880 | 1 | — | 0260-volume.js |
| encValues | 19882 | 1 | — | 0260-volume.js |
| encRound | 19884 | 39 | — | 0260-volume.js |
| encRect | 19925 | 33 | — | 0260-volume.js |
| encSum | 19960 | 28 | — | 0260-volume.js |
| encNumeric | 19990 | 6 | — | 0260-volume.js |
| encText | 19997 | 12 | — | 0260-volume.js |
| encExpr | 20011 | 13 | — | 0260-volume.js |
| encIntegral | 20026 | 20 | — | 0260-volume.js |
| encRegion | 20049 | 34 | — | 0260-volume.js |
| computeEnclosed | 20084 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20174 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20175 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20188 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20200 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20221 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20223 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20323 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20396 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20413 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20413 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20415 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20423 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20438 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20446 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20452 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20487 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20497 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20509 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20593 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20599 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20608 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20687 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20689 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20698 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20723 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20754 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20820 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20840 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20853 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20864 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20865 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20871 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20929 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20930 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20930 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20931 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20932 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20933 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20934 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20971 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20985 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20986 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20992 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21016 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21025 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21060 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21067 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21070 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21077 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21095 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21102 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21130 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21136 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21137 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21327 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21340 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21390 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21398 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21414 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21448 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21466 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21467 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21474 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21480 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21492 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21497 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21512 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21531 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21552 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21602 | 10 | — | 0290-3d-plot-1.js |
| labText | 21613 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21616 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21617 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21628 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21643 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21648 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21667 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21682 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21711 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21713 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21715 | 1 | — | 0290-3d-plot-1.js |
| digits | 21717 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21727 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21731 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21738 | 29 | — | 0290-3d-plot-1.js |
| digText | 21768 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21777 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21779 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21781 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21785 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21797 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21877 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21886 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21902 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21909 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22082 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22109 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22138 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22159 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22171 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22184 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22197 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22255 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22258 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22287 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22365 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22396 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22437 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22482 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22489 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22495 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22504 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22509 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22515 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22516 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22517 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22521 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22522 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22523 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22531 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22583 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22607 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22664 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22694 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22727 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22751 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22758 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22817 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22824 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23035 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23054 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23097 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23100 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23101 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23103 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23107 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23113 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23228 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23277 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23297 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23432 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23445 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23502 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23623 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23788 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23831 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24032 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24053 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24055 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24066 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24085 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24116 | 1 | — | 0310-3d-plot-3.js |
| pp | 24118 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24121 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24128 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24138 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24145 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24183 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24223 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24231 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24238 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24268 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24270 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24277 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24294 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24308 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24383 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24498 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24568 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24597 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24650 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24675 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24734 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24746 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24998 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25002 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25789 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25802 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25823 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25854 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26074 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26075 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26077 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26086 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26087 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26089 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26092 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26093 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26099 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26110 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26111 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26124 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26157 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26171 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26191 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26214 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26238 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26258 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26275 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26280 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26286 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26300 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26301 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26318 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26344 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26358 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26382 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26395 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26422 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26966 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26972 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26976 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26977 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26978 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26984 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27003 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27061 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27065 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27071 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27079 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27092 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27297 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27354 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27357 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27360 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27361 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27362 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27388 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27395 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27407 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27416 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27436 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27459 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27465 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27469 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27488 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27526 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27570 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27604 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27606 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27607 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27613 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27615 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27627 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27640 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27652 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27663 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27682 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27695 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27717 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27724 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27736 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27741 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27786 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27814 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27829 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27877 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28125 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28150 | 14 | — | 0380-user-definitions.js |
| noteNames | 28165 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28184 | 8 | — | 0380-user-definitions.js |
| noArgument | 28193 | 1 | — | 0380-user-definitions.js |
| savedForm | 28195 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28200 | 30 | — | 0380-user-definitions.js |
| renameDef | 28234 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28245 | 5 | — | 0380-user-definitions.js |
| defsNow | 28290 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28296 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28312 | 1 | — | 0380-user-definitions.js |
| openDefs | 28313 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28468 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28476 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28495 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28523 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28533 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28534 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28543 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28554 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28564 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28608 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28629 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28641 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28654 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28667 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28668 | 28 | — | 0400-history-search-selection.js |
| selKey | 28701 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28702 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28726 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28751 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28759 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28788 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28795 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28809 | 15 | — | 0400-history-search-selection.js |
| selMore | 28824 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28897 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28902 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28914 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28915 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28931 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28940 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28970 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28984 | 7 | — | 0410-memory-keys.js |
| showMemory | 28991 | 12 | — | 0410-memory-keys.js |
| memOp | 29009 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29029 | 1 | — | 0410-memory-keys.js |
| memRecall | 29038 | 3 | — | 0410-memory-keys.js |
| memAdd | 29043 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29113 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29128 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29145 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29150 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29167 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29177 | 5 | — | 0420-what-is-new.js |
| CARDS | 29184 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29192 | 5 | — | 0420-what-is-new.js |
| closeNews | 29199 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29200 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29244 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29267 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29268 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29271 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29282 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29284 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29312 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29318 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29326 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29331 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29340 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29390 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29392 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29408 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29418 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29428 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29436 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29438 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29459 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29481 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29499 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29508 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29525 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29528 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29534 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29543 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29553 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29564 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29589 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29593 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29600 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29621 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29622 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29636 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29642 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29648 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29663 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29767 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29774 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29802 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29808 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29817 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29824 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29831 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29837 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29842 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29847 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29848 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29849 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29858 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29863 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29874 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29881 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29905 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29908 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29925 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29956 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29966 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29971 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29974 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29977 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29981 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29992 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30011 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30233 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30250 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30252 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30260 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30264 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30271 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30280 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30287 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30294 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30317 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30318 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30322 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30334 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30348 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30410 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30443 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30530 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30543 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30580 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30582 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30584 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30587 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30594 | 1 | — | 0440-everyday-calculations.js |
| grown | 30597 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30599 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30678 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30680 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30719 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30726 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30728 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30729 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30731 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30731 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30733 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30735 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30738 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30742 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30742 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30744 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30745 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30746 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30748 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30750 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30763 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30767 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30768 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30772 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30831 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30841 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30851 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30949 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31023 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31072 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31149 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31193 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31203 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31263 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31270 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31272 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31292 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31293 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31294 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31296 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31299 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31300 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31346 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31361 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31365 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31371 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31377 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31424 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31440 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31442 | 5 | — | 0460-statistics-1.js |
| statNum | 31448 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31463 | 5 | — | 0460-statistics-1.js |
| statVal | 31472 | 4 | — | 0460-statistics-1.js |
| statPlain | 31484 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31495 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31507 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31519 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31532 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31539 | 4 | — | 0460-statistics-1.js |
| statMedian | 31549 | 1 | — | 0460-statistics-1.js |
| statSum | 31553 | 5 | — | 0460-statistics-1.js |
| statOne | 31559 | 17 | — | 0460-statistics-1.js |
| allSame | 31579 | 1 | — | 0460-statistics-1.js |
| statLine | 31582 | 17 | — | 0460-statistics-1.js |
| statR2 | 31601 | 10 | — | 0460-statistics-1.js |
| statModels | 31612 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31729 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31743 | 1 | — | 0460-statistics-1.js |
| notePut | 31744 | 1 | — | 0460-statistics-1.js |
| noteSum | 31745 | 1 | — | 0460-statistics-1.js |
| cellPut | 31748 | 1 | — | 0460-statistics-1.js |
| cellSum | 31749 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31750 | 21 | — | 0460-statistics-1.js |
| slipKey | 31799 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31801 | 155 | — | 0460-statistics-1.js |
| importDecode | 31973 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31991 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32012 | 7 | — | 0460-statistics-1.js |
| importParse | 32020 | 33 | — | 0460-statistics-1.js |
| importFailText | 32053 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32067 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32082 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32158 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32182 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32188 | 2 | — | 0460-statistics-1.js |
| noteWord | 32192 | 1 | — | 0460-statistics-1.js |
| noteUses | 32194 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32208 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32898 | 9 | — | 0470-statistics-2.js |
| DISTS | 32908 | 7 | — | 0470-statistics-2.js |
| distCheck | 32917 | 7 | — | 0470-statistics-2.js |
| distPdf | 32925 | 14 | — | 0470-statistics-2.js |
| distMoments | 32960 | 7 | — | 0470-statistics-2.js |
| distRange | 32967 | 8 | — | 0470-statistics-2.js |
| distExpr | 32981 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32996 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33016 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33059 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33087 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33103 | 8 | — | 0470-statistics-2.js |
| tickNum | 33111 | 1 | — | 0470-statistics-2.js |
| binStep | 33115 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33126 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33128 | 1 | — | 0470-statistics-2.js |
| statsNow | 33134 | 1 | — | 0470-statistics-2.js |
| statsWith | 33141 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33153 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33176 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33190 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33944 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33950 | 5 | — | 0470-statistics-2.js |
| unitKind | 33968 | 1 | — | 0470-statistics-2.js |
| convUnits | 33971 | 1 | — | 0470-statistics-2.js |
| unitShort | 33973 | 1 | — | 0470-statistics-2.js |
| unitName | 33975 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33977 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33978 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33980 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33982 | 4 | — | 0470-statistics-2.js |
| plainText | 33992 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33994 | 6 | — | 0470-statistics-2.js |
| currencySign | 34001 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34008 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34014 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34016 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34019 | 1 | — | 0470-statistics-2.js |
| unitParts | 34021 | 13 | — | 0470-statistics-2.js |
| unitWords | 34035 | 1 | — | 0470-statistics-2.js |
| unitFind | 34037 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34059 | 33 | — | 0470-statistics-2.js |
| openConverter | 34094 | 5 | — | 0470-statistics-2.js |
| convertPane | 34106 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34113 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34575 | 6 | — | 0480-tools-1.js |
| toolTexts | 34586 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34599 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34608 | 4 | — | 0480-tools-1.js |
| toolMoment | 34617 | 1 | — | 0480-tools-1.js |
| toolCopy | 34618 | 1 | — | 0480-tools-1.js |
| toolKeep | 34619 | 1 | — | 0480-tools-1.js |
| toolMemo | 34621 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34622 | 1 | — | 0480-tools-1.js |
| itApi | 34623 | 8 | — | 0480-tools-1.js |
| loadCAD | 34632 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34638 | 4 | — | 0480-tools-1.js |
| cadApi | 34642 | 12 | — | 0480-tools-1.js |
| openCAD | 34654 | 4 | — | 0480-tools-1.js |
| pickCad | 34660 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34685 | 8 | — | 0480-tools-1.js |
| cadArrived | 34693 | 26 | — | 0480-tools-1.js |
| loadAR | 34720 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34723 | 4 | — | 0480-tools-1.js |
| arApi | 34729 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34736 | 3 | — | 0480-tools-1.js |
| loadTech | 34742 | 4 | — | 0480-tools-1.js |
| jsonOf | 34746 | 1 | — | 0480-tools-1.js |
| techApi | 34747 | 23 | — | 0480-tools-1.js |
| openTech | 34770 | 3 | — | 0480-tools-1.js |
| openToolLine | 34774 | 1 | — | 0480-tools-1.js |
| itKindOf | 34779 | 17 | — | 0480-tools-1.js |
| itWork | 34796 | 4 | — | 0480-tools-1.js |
| itPreview | 34801 | 8 | — | 0480-tools-1.js |
| itCommit | 34810 | 13 | — | 0480-tools-1.js |
| updateItBand | 34826 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34842 | 3 | — | 0480-tools-1.js |
| useTool | 34845 | 12 | — | 0480-tools-1.js |
| toolRow | 34857 | 5 | — | 0480-tools-1.js |
| openTools | 34863 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34931 | 2 | — | 0480-tools-1.js |
| PV | 34934 | 23 | — | 0480-tools-1.js |
| PHYS | 34959 | 146 | — | 0480-tools-1.js |
| typedSig | 35107 | 8 | — | 0480-tools-1.js |
| sigRound | 35119 | 17 | — | 0480-tools-1.js |
| unitShow | 35137 | 1 | — | 0480-tools-1.js |
| supNum | 35138 | 1 | — | 0480-tools-1.js |
| unitDim | 35141 | 8 | — | 0480-tools-1.js |
| closedExpr | 35152 | 1 | — | 0480-tools-1.js |
| physValue | 35153 | 16 | — | 0480-tools-1.js |
| physParse | 35170 | 6 | — | 0480-tools-1.js |
| physAsk | 35189 | 1 | — | 0480-tools-1.js |
| physGate | 35191 | 21 | — | 0480-tools-1.js |
| physSolve | 35212 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35264 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35461 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35462 | 1 | — | 0480-tools-1.js |
| prRng | 35465 | 5 | — | 0480-tools-1.js |
| prGcd | 35470 | 1 | — | 0480-tools-1.js |
| prQ | 35471 | 1 | — | 0480-tools-1.js |
| prQtext | 35472 | 1 | — | 0480-tools-1.js |
| prPoly | 35475 | 9 | — | 0480-tools-1.js |
| prMake | 35485 | 75 | — | 0480-tools-1.js |
| prSteps | 35561 | 1 | — | 0480-tools-1.js |
| prAsk | 35562 | 6 | — | 0480-tools-1.js |
| prAnswer | 35569 | 8 | — | 0480-tools-1.js |
| prParts | 35578 | 7 | — | 0480-tools-1.js |
| prJudge | 35586 | 23 | — | 0480-tools-1.js |
| prHint | 35610 | 11 | — | 0480-tools-1.js |
| prRedo | 35621 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35622 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35623 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35627 | 2 | — | 0480-tools-1.js |
| prIsIT | 35629 | 1 | — | 0480-tools-1.js |
| prSub | 35630 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35631 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35632 | 76 | — | 0480-tools-1.js |
| prAskIT | 35708 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35734 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35746 | 18 | — | 0480-tools-1.js |
| prHintIT | 35765 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35793 | 32 | — | 0480-tools-1.js |
| itGoName | 35941 | 6 | — | 0490-tools-2.js |
| itGo | 35947 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35952 | 23 | — | 0490-tools-2.js |
| openITIndex | 35975 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35989 | 13 | — | 0490-tools-2.js |
| prPrint | 36002 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36012 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36122 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36206 | 1 | — | 0490-tools-2.js |
| cardOf | 36215 | 1 | — | 0490-tools-2.js |
| levelName | 36216 | 1 | — | 0490-tools-2.js |
| openLearn | 36217 | 31 | — | 0490-tools-2.js |
| cardGraph | 36249 | 37 | — | 0490-tools-2.js |
| cardExample | 36290 | 18 | — | 0490-tools-2.js |
| cardSection | 36308 | 1 | — | 0490-tools-2.js |
| symLearned | 36325 | 1 | — | 0490-tools-2.js |
| symDictInto | 36326 | 25 | — | 0490-tools-2.js |
| symExample | 36355 | 7 | — | 0490-tools-2.js |
| symSlider | 36363 | 28 | — | 0490-tools-2.js |
| openSymCard | 36392 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36419 | 33 | — | 0490-tools-2.js |
| openCard | 36453 | 35 | — | 0490-tools-2.js |
| autoArgs | 36489 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36490 | 27 | — | 0490-tools-2.js |
| keyWhere | 36521 | 8 | — | 0490-tools-2.js |
| howShown | 36529 | 1 | — | 0490-tools-2.js |
| howGo | 36530 | 1 | — | 0490-tools-2.js |
| howRow | 36531 | 9 | — | 0490-tools-2.js |
| cardForLine | 36541 | 24 | — | 0490-tools-2.js |
| cardKeys | 36566 | 1 | — | 0490-tools-2.js |
| cardHow | 36571 | 7 | — | 0490-tools-2.js |
| lsE | 36579 | 1 | — | 0490-tools-2.js |
| lsS | 36580 | 1 | — | 0490-tools-2.js |
| ownText | 36582 | 1 | — | 0490-tools-2.js |
| lessonFill | 36593 | 10 | — | 0490-tools-2.js |
| prHow | 36605 | 1 | — | 0490-tools-2.js |
| unitSheet | 36608 | 10 | — | 0490-tools-2.js |
| newestLine | 36621 | 1 | — | 0490-tools-2.js |
| openToolId | 36622 | 1 | — | 0490-tools-2.js |
| open3dTry | 36631 | 7 | — | 0490-tools-2.js |
| needLine | 36638 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36639 | 36 | — | 0490-tools-2.js |
| openAppCard | 36675 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36694 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36699 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36707 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36719 | 8 | — | 0500-lists.js |
| openLists | 36727 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36751 | 2 | — | 0510-result-actions.js |
| copyActs | 36753 | 1 | — | 0510-result-actions.js |
| valueSheet | 36754 | 6 | — | 0510-result-actions.js |
| resultSheet | 36768 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36781 | 7 | — | 0510-result-actions.js |
| keepResult | 36796 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36806 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36982 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37190 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37232 | 1 | — | 0520-settings.js |
| updateChips | 37233 | 12 | — | 0520-settings.js |
| fitBar | 37253 | 6 | — | 0520-settings.js |
| fitEntry | 37278 | 28 | — | 0520-settings.js |
| fieldInSight | 37308 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37318 | 10 | — | 0520-settings.js |
| precisionOther | 37329 | 6 | — | 0520-settings.js |
| cycle | 37335 | 7 | — | 0520-settings.js |
| quickNow | 37346 | 1 | — | 0520-settings.js |
| quickSheet | 37347 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37369 | 6 | — | 0520-settings.js |
| saveSettings | 37380 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37398 | 5 | — | 0530-about.js |
| shareApp | 37404 | 6 | — | 0530-about.js |
| sendFeedback | 37412 | 9 | — | 0530-about.js |
| openAbout | 37421 | 53 | — | 0530-about.js |
| loadLicenses | 37475 | 10 | — | 0530-about.js |
| openLicenses | 37485 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37514 | 1 | — | 0540-pro.js |
| proPrompt | 37520 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37557 | 5 | — | 0540-pro.js |
| openTerms | 37565 | 1 | — | 0540-pro.js |
| cautionLine | 37571 | 4 | — | 0540-pro.js |
| joinSentences | 37576 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37581 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37593 | 1 | — | 0540-pro.js |
| PRO_LINE | 37595 | 24 | — | 0540-pro.js |
| PRO_INFO | 37620 | 32 | — | 0540-pro.js |
| proFeatures | 37656 | 7 | — | 0540-pro.js |
| proIco | 37686 | 6 | — | 0540-pro.js |
| freeFeatures | 37693 | 6 | — | 0540-pro.js |
| openPro | 37699 | 7 | — | 0540-pro.js |
| proStrip | 37710 | 18 | — | 0540-pro.js |
| fillPro | 37728 | 78 | — | 0540-pro.js |
| buyPro | 37806 | 4 | — | 0540-pro.js |
| restorePro | 37810 | 5 | — | 0540-pro.js |
| proChanged | 37816 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37832 | 30 | — | 0550-export.js |
| plainNumber | 37867 | 4 | — | 0550-export.js |
| clearHistImport | 37879 | 4 | histImport | 0550-export.js |
| importHistory | 37883 | 6 | histImport | 0550-export.js |
| csvContext | 37904 | 6 | — | 0550-export.js |
| readContext | 37910 | 13 | — | 0550-export.js |
| mapSnapshot | 37923 | 1 | — | 0550-export.js |
| fitFormOk | 37928 | 1 | — | 0550-export.js |
| histArith | 37929 | 1 | — | 0550-export.js |
| histValueOk | 37930 | 1 | — | 0550-export.js |
| saysExact | 37933 | 1 | — | 0550-export.js |
| keptValueOk | 37934 | 1 | — | 0550-export.js |
| histDec | 37942 | 1 | — | 0550-export.js |
| histKindCell | 37950 | 1 | — | 0550-export.js |
| histValueCell | 37958 | 1 | — | 0550-export.js |
| histSolFits | 37961 | 9 | — | 0550-export.js |
| histValueFits | 37973 | 21 | — | 0550-export.js |
| histToolFromFile | 37998 | 15 | — | 0550-export.js |
| exprForm | 38017 | 1 | — | 0550-export.js |
| histKeyExpr | 38018 | 1 | — | 0550-export.js |
| histFromComma | 38020 | 7 | — | 0550-export.js |
| histFromFile | 38031 | 6 | — | 0550-export.js |
| histExprFromFile | 38040 | 4 | — | 0550-export.js |
| histMinute | 38046 | 1 | — | 0550-export.js |
| histFileSame | 38059 | 23 | — | 0550-export.js |
| histAnswerKey | 38085 | 6 | — | 0550-export.js |
| histSameLine | 38094 | 2 | — | 0550-export.js |
| renumberRead | 38100 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38115 | 6 | — | 0550-export.js |
| parseHistoryFile | 38122 | 98 | — | 0550-export.js |
| histCsvKey | 38245 | 1 | — | 0550-export.js |
| readHistoryFile | 38254 | 85 | histPinned | 0550-export.js |
| historyFileText | 38343 | 1 | — | 0550-export.js |
| exportHistory | 38346 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38370 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38375 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38383 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38393 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38399 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38408 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38426 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38456 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38479 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38491 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38502 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38540 | 7 | — | 0570-back-pause.js |
| resetKeys | 38551 | 5 | — | 0570-back-pause.js |
| resetSheet | 38556 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38581 | 12 | — | 0570-back-pause.js |
| undoReady | 38595 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38599 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38601 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38604 | 7 | — | 0570-back-pause.js |
| resetAll | 38611 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38641 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38650 | 23 | — | 0570-back-pause.js |
| defsOf | 38673 | 1 | — | 0570-back-pause.js |
| namesGone | 38675 | 10 | — | 0570-back-pause.js |
| putBackLater | 38688 | 7 | — | 0570-back-pause.js |
| lostSheet | 38697 | 10 | — | 0570-back-pause.js |
| resetUndo | 38707 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38768 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38777 | 4 | — | 0570-back-pause.js |
| plainObj | 38781 | 1 | — | 0570-back-pause.js |
| keptInner | 38783 | 1 | — | 0570-back-pause.js |
| nameOk | 38785 | 1 | — | 0570-back-pause.js |
| textOk | 38786 | 1 | — | 0570-back-pause.js |
| defVarOk | 38787 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38788 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38791 | 2 | — | 0570-back-pause.js |
| backupValue | 38794 | 57 | — | 0570-back-pause.js |
| backupCheck | 38854 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38903 | 4 | — | 0570-back-pause.js |
| utf8Size | 38928 | 10 | — | 0570-back-pause.js |
| megabytes | 38938 | 1 | — | 0570-back-pause.js |
| groupedInt | 38939 | 1 | — | 0570-back-pause.js |
| backupOver | 38941 | 35 | — | 0570-back-pause.js |
| backupData | 38977 | 24 | — | 0570-back-pause.js |
| backupExport | 39001 | 31 | — | 0570-back-pause.js |
| backupSaved | 39033 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39047 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39065 | 13 | — | 0570-back-pause.js |
| backupArrived | 39079 | 7 | — | 0570-back-pause.js |
| backupSheet | 39087 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39117 | 1 | — | 0570-back-pause.js |
| defineEach | 39119 | 13 | — | 0570-back-pause.js |
| backupApply | 39132 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39183 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39184 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39217 | 3 | — | 0580-boot.js |
| activeSkin | 39220 | 1 | — | 0580-boot.js |
| skinFace | 39222 | 6 | — | 0580-boot.js |
| openSettingAt | 39229 | 8 | — | 0580-boot.js |
| openThemes | 39238 | 5 | — | 0580-boot.js |
| closeSkinTip | 39248 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39249 | 21 | skinTip | 0580-boot.js |
| tellBars | 39273 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39283 | 7 | — | 0580-boot.js |
| addKeyHint | 39291 | 4 | — | 0580-boot.js |
| syncKeyHints | 39295 | 6 | — | 0580-boot.js |
| fitKeyHints | 39303 | 13 | — | 0580-boot.js |
| applyTheme | 39317 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39348 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39373 | 19 | — | 0580-boot.js |
| chooseLanguage | 39395 | 5 | — | 0580-boot.js |
| langAutoLabel | 39401 | 5 | — | 0580-boot.js |
| langAutoNote | 39406 | 1 | — | 0580-boot.js |
| setLanguage | 39407 | 27 | — | 0580-boot.js |
| laterScript | 39463 | 23 | — | 0580-boot.js |
| holdTaps | 39488 | 18 | — | 0580-boot.js |
| readKatex | 39507 | 19 | — | 0580-boot.js |
| afterStart | 39527 | 1 | — | 0580-boot.js |
| boot | 39528 | 34 | — | 0580-boot.js |
| startEngine | 39564 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39566 | 46 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39612 | 7 | — | 0580-boot.js |
