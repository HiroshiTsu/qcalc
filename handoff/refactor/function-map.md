# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,639、ページの関数の一番上の関数 1,817、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25003 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33184 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32202 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26423 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5941 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34107 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24747 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27878 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30005 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15073 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36976 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18455 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27093 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23832 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9927 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21138 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35258 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22825 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21910 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18678 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12451 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23624 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31795 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28307 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19242 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34953 | 146 | tools | 0480-tools-1.js |
| revShells | 17934 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18198 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5237 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15777 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12621 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1939 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2934 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1760 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11669 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1946 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2439 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28488 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9035 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2901 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28601 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32074 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1943 | 61 | 2 | keepLine, releaseKept |
| histSel | 1920 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1948 | 8 | 2 | liveCell, liveCellOff |
| page | 2230 | 8 | 2 | setPage, settingsChanged |
| sugData | 13813 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1922 | 5 | 2 | memAdd, memOp |
| backupTip | 39176 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1920 | 4 | 2 | closeNews, showNews |
| fromBand | 1949 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5863 | 4 | 2 | commit, commitWork |
| stopping | 5863 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39241 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1920 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1948 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2019 | 2 | 2 | autoFold, foldKeys |
| refitT | 909 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 995 | 1 | 2 | openSettings, saveSettings |
| livePending | 1947 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3719 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5863 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13134 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13813 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37870 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38484 | 1 | 2 | fileSaved, saveText |
| S | 958 | 81 | 1 | openSettings |
| NF | 1027 | 46 | 1 | applyNumFmt |
| commaMode | 1027 | 30 | 1 | applyNumFmt |
| engineReady | 3719 | 13 | 1 | tryEngine |
| ansNos | 1778 | 10 | 1 | setAnsNos |
| PRO | 1318 | 6 | 1 | proChanged |
| dualKeys | 2439 | 6 | 1 | applyDualKeys |
| keysFolded | 2483 | 6 | 1 | foldKeys |
| rpnKeys | 2394 | 5 | 1 | buildKeypad |
| histTouching | 1962 | 4 | 1 | histTouchEnd |
| digitsSeen | 29421 | 4 | 1 | digitsMark |
| histReveal | 1952 | 3 | 1 | revealHistLine |
| pinch | 2079 | 3 | 1 | bindPinch |
| engineName | 37382 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1947 | 2 | 1 | showPreview |
| progEl | 2611 | 2 | 1 | progBand |
| rpnEl | 2811 | 2 | 1 | rpnPaint |
| previewTimer | 3719 | 2 | 1 | exprChanged |
| busyTimer | 5863 | 2 | 1 | commitWork |
| flashTimer | 6234 | 2 | 1 | flashRecorded |
| iRad | 16188 | 2 | 1 | computeCurveSolid |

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
| givenExpr | 3630 | 54 | — | 0090-elements-2.js |
| stopped | 3685 | 1 | — | 0090-elements-2.js |
| partOnly | 3687 | 14 | — | 0090-elements-2.js |
| leftOver | 3702 | 4 | — | 0090-elements-2.js |
| normalizeField | 3709 | 7 | — | 0090-elements-2.js |
| draftNow | 3721 | 1 | — | 0090-elements-2.js |
| noteField | 3726 | 9 | — | 0090-elements-2.js |
| stepField | 3735 | 13 | — | 0090-elements-2.js |
| syncTyping | 3771 | 1 | — | 0090-elements-2.js |
| exprChanged | 3772 | 21 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3795 | 1 | — | 0090-elements-2.js |
| asRead | 3796 | 1 | — | 0090-elements-2.js |
| treeProblem | 3804 | 28 | — | 0090-elements-2.js |
| isOpen | 3833 | 1 | — | 0090-elements-2.js |
| updateMathView | 3837 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3870 | 9 | — | 0090-elements-2.js |
| mathMarks | 3882 | 9 | — | 0090-elements-2.js |
| naturalSource | 3897 | 8 | — | 0090-elements-2.js |
| revealAt | 3905 | 10 | — | 0090-elements-2.js |
| revealIn | 3916 | 5 | — | 0090-elements-2.js |
| inputNotes | 3967 | 72 | — | 0090-elements-2.js |
| withNotes | 4041 | 10 | — | 0090-elements-2.js |
| previewFor | 4053 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4078 | 9 | — | 0090-elements-2.js |
| previewRefs | 4090 | 9 | — | 0090-elements-2.js |
| stopPreview | 4101 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4102 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4141 | 17 | — | 0090-elements-2.js |
| resultOf | 4160 | 1 | — | 0090-elements-2.js |
| shownText | 4161 | 6 | — | 0090-elements-2.js |
| displayResult | 4167 | 7 | — | 0090-elements-2.js |
| typedAgain | 4178 | 5 | — | 0090-elements-2.js |
| copyResultText | 4183 | 5 | — | 0090-elements-2.js |
| latexOf | 4191 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4225 | 20 | — | 0090-elements-2.js |
| ungroupText | 4247 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4253 | 4 | — | 0090-elements-2.js |
| resultText | 4257 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4268 | 40 | — | 0090-elements-2.js |
| supText | 4321 | 1 | — | 0090-elements-2.js |
| topApprox | 4323 | 13 | — | 0090-elements-2.js |
| answerWords | 4339 | 6 | — | 0090-elements-2.js |
| resultLines | 4346 | 7 | — | 0090-elements-2.js |
| hasUnits | 4354 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4362 | 7 | — | 0090-elements-2.js |
| numberNodes | 4372 | 41 | — | 0090-elements-2.js |
| plainInto | 4414 | 14 | — | 0090-elements-2.js |
| groupText | 4434 | 14 | — | 0090-elements-2.js |
| mathWords | 4452 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4516 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4547 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4584 | 7 | — | 0090-elements-2.js |
| showResult | 4592 | 9 | — | 0090-elements-2.js |
| nearFit | 4601 | 12 | — | 0090-elements-2.js |
| showOnly | 4613 | 20 | — | 0090-elements-2.js |
| showReply | 4633 | 1 | — | 0090-elements-2.js |
| fitLines | 4636 | 37 | — | 0090-elements-2.js |
| isMathWord | 4676 | 1 | — | 0090-elements-2.js |
| mathResult | 4679 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4894 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4895 | 6 | — | 0090-elements-2.js |
| argName | 4981 | 8 | — | 0090-elements-2.js |
| argNames | 4989 | 1 | — | 0090-elements-2.js |
| kindText | 4990 | 7 | — | 0090-elements-2.js |
| localMessage | 4999 | 16 | — | 0090-elements-2.js |
| sayable | 5023 | 1 | — | 0090-elements-2.js |
| POLE | 5024 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5025 | 1 | — | 0090-elements-2.js |
| typedCall | 5027 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5031 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5042 | 1 | — | 0100-giac-1.js |
| casKind | 5046 | 4 | — | 0100-giac-1.js |
| lateReply | 5050 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5052 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5065 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5066 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5076 | 7 | — | 0100-giac-1.js |
| casHint | 5084 | 13 | — | 0100-giac-1.js |
| casLoad | 5100 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5104 | 9 | — | 0100-giac-1.js |
| casFailText | 5115 | 1 | — | 0100-giac-1.js |
| casPlain | 5122 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5123 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5128 | 6 | — | 0100-giac-1.js |
| casChecks | 5137 | 1 | — | 0100-giac-1.js |
| casSame | 5138 | 1 | — | 0100-giac-1.js |
| casClose | 5138 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5139 | 1 | — | 0100-giac-1.js |
| casCheck | 5139 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5146 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5176 | 21 | — | 0100-giac-1.js |
| casAngled | 5202 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5208 | 16 | — | 0100-giac-1.js |
| casSigned | 5227 | 9 | — | 0100-giac-1.js |
| casTry | 5237 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5385 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5408 | 65 | — | 0100-giac-1.js |
| whyNone | 5474 | 6 | — | 0100-giac-1.js |
| topArgs | 5481 | 10 | — | 0100-giac-1.js |
| orderNote | 5493 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5496 | 1 | — | 0100-giac-1.js |
| engineForm | 5497 | 1 | — | 0100-giac-1.js |
| exactAgain | 5508 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5519 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5557 | 15 | — | 0100-giac-1.js |
| quantityName | 5572 | 1 | — | 0100-giac-1.js |
| dimText | 5574 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5586 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5596 | 11 | — | 0100-giac-1.js |
| targetOf | 5608 | 19 | — | 0100-giac-1.js |
| dimSum | 5628 | 1 | — | 0100-giac-1.js |
| powersOf | 5629 | 1 | — | 0100-giac-1.js |
| sourceOf | 5631 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5650 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5651 | 1 | — | 0100-giac-1.js |
| otherKind | 5652 | 1 | — | 0100-giac-1.js |
| nearKind | 5655 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5713 | 25 | — | 0100-giac-1.js |
| showPreview | 5746 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5758 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5759 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5760 | 39 | — | 0100-giac-1.js |
| inchHint | 5802 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5816 | 1 | — | 0100-giac-1.js |
| symbolNote | 5819 | 21 | — | 0100-giac-1.js |
| inNote | 5841 | 4 | — | 0100-giac-1.js |
| inchNote | 5845 | 10 | — | 0100-giac-1.js |
| cutMessage | 5856 | 6 | — | 0100-giac-1.js |
| STARTING | 5863 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5878 | 1 | — | 0100-giac-1.js |
| fieldStep | 5879 | 1 | — | 0100-giac-1.js |
| later | 5880 | 1 | — | 0100-giac-1.js |
| waits | 5881 | 1 | — | 0100-giac-1.js |
| commit | 5902 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5921 | 5 | — | 0100-giac-1.js |
| unanswered | 5928 | 7 | — | 0100-giac-1.js |
| exactCame | 5938 | 3 | — | 0100-giac-1.js |
| commitWork | 5941 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6226 | 1 | — | 0100-giac-1.js |
| keptStale | 6227 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6231 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6235 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6246 | 11 | — | 0100-giac-1.js |
| keepLine | 6257 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6298 | 20 | — | 0100-giac-1.js |
| releaseKept | 6320 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6352 | 1 | — | 0100-giac-1.js |
| keptCut | 6359 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6410 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6435 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6468 | 16 | — | 0100-giac-1.js |
| definitionKept | 6486 | 23 | — | 0100-giac-1.js |
| definitionMade | 6509 | 11 | — | 0100-giac-1.js |
| setInput | 6520 | 12 | — | 0100-giac-1.js |
| hasAns | 6538 | 1 | — | 0110-giac-2.js |
| ansResolved | 6539 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6560 | 7 | — | 0110-giac-2.js |
| announce | 6592 | 7 | — | 0110-giac-2.js |
| formBoxes | 6625 | 1 | — | 0110-giac-2.js |
| cfRow | 6627 | 1 | — | 0110-giac-2.js |
| cfCol | 6628 | 1 | — | 0110-giac-2.js |
| cfOp | 6629 | 1 | — | 0110-giac-2.js |
| cfBig | 6630 | 1 | — | 0110-giac-2.js |
| cfT | 6631 | 1 | — | 0110-giac-2.js |
| cfLbl | 6632 | 1 | — | 0110-giac-2.js |
| textWidth | 6732 | 1 | — | 0110-giac-2.js |
| cfTeX | 6734 | 1 | — | 0110-giac-2.js |
| renderTeX | 6735 | 4 | — | 0110-giac-2.js |
| scanBox | 6743 | 11 | — | 0110-giac-2.js |
| boxText | 6755 | 5 | — | 0110-giac-2.js |
| asUnknown | 6763 | 5 | — | 0110-giac-2.js |
| formUnknown | 6771 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6773 | 9 | — | 0110-giac-2.js |
| formVar | 6783 | 5 | — | 0110-giac-2.js |
| formValue | 6788 | 10 | — | 0110-giac-2.js |
| eqNames | 6799 | 4 | — | 0110-giac-2.js |
| countEq | 6803 | 1 | — | 0110-giac-2.js |
| formProblems | 6805 | 36 | — | 0110-giac-2.js |
| formMissing | 6842 | 9 | — | 0110-giac-2.js |
| openForm | 6852 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6975 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7037 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7061 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7111 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7115 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7150 | 7 | — | 0110-giac-2.js |
| showCellPos | 7157 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7162 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7191 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7201 | 1 | — | 0110-giac-2.js |
| buildEquations | 7202 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7236 | 2 | — | 0110-giac-2.js |
| removeEquation | 7238 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7249 | 6 | — | 0110-giac-2.js |
| eqSide | 7256 | 5 | — | 0110-giac-2.js |
| solveExpr | 7261 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7275 | 4 | — | 0110-giac-2.js |
| closeForm | 7279 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7291 | 4 | — | 0110-giac-2.js |
| focusBox | 7298 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7307 | 11 | — | 0110-giac-2.js |
| formEnter | 7321 | 17 | — | 0110-giac-2.js |
| formChanged | 7338 | 68 | — | 0110-giac-2.js |
| revealResult | 7410 | 14 | — | 0110-giac-2.js |
| formInsert | 7425 | 17 | — | 0110-giac-2.js |
| formCalculate | 7442 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7475 | 8 | — | 0110-giac-2.js |
| formRestore | 7483 | 8 | — | 0110-giac-2.js |
| formRemember | 7492 | 19 | — | 0110-giac-2.js |
| keepDraft | 7514 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7519 | 5 | — | 0110-giac-2.js |
| formStep | 7525 | 14 | — | 0110-giac-2.js |
| formClear | 7539 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7550 | 23 | — | 0110-giac-2.js |
| matrixCells | 7574 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7584 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7597 | 8 | — | 0110-giac-2.js |
| tableIn | 7614 | 18 | — | 0110-giac-2.js |
| splitRow | 7632 | 1 | — | 0110-giac-2.js |
| pasteValue | 7648 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7656 | 10 | — | 0110-giac-2.js |
| pastedValues | 7667 | 7 | — | 0110-giac-2.js |
| pastedCells | 7675 | 8 | — | 0110-giac-2.js |
| pasteText | 7685 | 6 | — | 0110-giac-2.js |
| clipApi | 7694 | 1 | — | 0110-giac-2.js |
| clipShow | 7697 | 4 | — | 0110-giac-2.js |
| clipLook | 7701 | 8 | — | 0110-giac-2.js |
| clipPaste | 7709 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7722 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7791 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7800 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7829 | 27 | — | 0110-giac-2.js |
| parseBlock | 7857 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7871 | 21 | — | 0110-giac-2.js |
| formPaste | 7892 | 28 | — | 0110-giac-2.js |
| splitTop | 7922 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7933 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7976 | 9 | — | 0110-giac-2.js |
| hasX | 7991 | 1 | — | 0110-giac-2.js |
| r6 | 7992 | 1 | — | 0110-giac-2.js |
| eqVars | 7993 | 4 | — | 0110-giac-2.js |
| formGraphable | 7997 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8017 | 12 | — | 0110-giac-2.js |
| around | 8029 | 1 | — | 0110-giac-2.js |
| pairText | 8031 | 1 | — | 0110-giac-2.js |
| formGraph | 8032 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8116 | 11 | — | 0120-giac-3.js |
| plotSystem | 8128 | 15 | — | 0120-giac-3.js |
| matrixRows | 8154 | 15 | — | 0120-giac-3.js |
| graphRoute | 8169 | 39 | — | 0120-giac-3.js |
| graphOf | 8208 | 23 | — | 0120-giac-3.js |
| graphLabel | 8232 | 2 | — | 0120-giac-3.js |
| plottable | 8239 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8248 | 1 | — | 0120-giac-3.js |
| beforeClose | 8250 | 4 | — | 0120-giac-3.js |
| selectBox | 8256 | 17 | — | 0120-giac-3.js |
| firstPart | 8275 | 1 | — | 0120-giac-3.js |
| referenceParts | 8289 | 1 | — | 0120-giac-3.js |
| referenceText | 8290 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8291 | 1 | — | 0120-giac-3.js |
| lineRefs | 8293 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8294 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8321 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8343 | 1 | — | 0120-giac-3.js |
| asValue | 8346 | 1 | — | 0120-giac-3.js |
| refsPut | 8348 | 23 | — | 0120-giac-3.js |
| putAns | 8377 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8388 | 1 | — | 0120-giac-3.js |
| isOwnName | 8399 | 1 | — | 0120-giac-3.js |
| ansApart | 8400 | 1 | — | 0120-giac-3.js |
| ansFixed | 8401 | 12 | — | 0120-giac-3.js |
| ansNot | 8413 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8427 | 1 | — | 0120-giac-3.js |
| hasConstant | 8460 | 4 | — | 0120-giac-3.js |
| rowValue | 8465 | 9 | — | 0120-giac-3.js |
| wrapValue | 8479 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8482 | 7 | — | 0120-giac-3.js |
| roundHowText | 8490 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8496 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8502 | 1 | — | 0120-giac-3.js |
| sureZeros | 8507 | 6 | — | 0120-giac-3.js |
| endsOf | 8514 | 4 | — | 0120-giac-3.js |
| farFrom | 8519 | 8 | — | 0120-giac-3.js |
| halfUlp | 8528 | 1 | — | 0120-giac-3.js |
| keptValue | 8536 | 11 | — | 0120-giac-3.js |
| applyUnc | 8549 | 1 | — | 0120-giac-3.js |
| settlePM | 8554 | 1 | — | 0120-giac-3.js |
| settleUnc | 8559 | 24 | — | 0120-giac-3.js |
| pmRight | 8600 | 1 | — | 0120-giac-3.js |
| lossKind | 8601 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8616 | 1 | — | 0120-giac-3.js |
| lossFound | 8620 | 18 | — | 0120-giac-3.js |
| settleLoss | 8640 | 35 | — | 0120-giac-3.js |
| lossPreview | 8677 | 6 | — | 0120-giac-3.js |
| decParts | 8685 | 1 | — | 0120-giac-3.js |
| sigDigits | 8687 | 1 | — | 0120-giac-3.js |
| roundSig | 8689 | 1 | — | 0120-giac-3.js |
| decAgree | 8691 | 1 | — | 0120-giac-3.js |
| curPrecision | 8693 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8697 | 1 | — | 0120-giac-3.js |
| ansBack | 8713 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8730 | 1 | — | 0120-giac-3.js |
| bigGet | 8736 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8739 | 1 | — | 0120-giac-3.js |
| bigTried | 8740 | 1 | — | 0120-giac-3.js |
| hpGet | 8741 | 1 | — | 0120-giac-3.js |
| selUnc | 8745 | 5 | — | 0120-giac-3.js |
| lineUsable | 8751 | 1 | — | 0120-giac-3.js |
| refApprox | 8753 | 7 | — | 0120-giac-3.js |
| refineRefs | 8764 | 36 | — | 0120-giac-3.js |
| askExact | 8810 | 8 | — | 0120-giac-3.js |
| askValue | 8818 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8834 | 23 | — | 0120-giac-3.js |
| knowSure | 8859 | 26 | — | 0120-giac-3.js |
| sureRefs | 8886 | 6 | — | 0120-giac-3.js |
| lineAgain | 8897 | 1 | — | 0120-giac-3.js |
| ungrouped | 8898 | 1 | — | 0120-giac-3.js |
| bigExact | 8899 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8940 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8952 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8958 | 4 | — | 0120-giac-3.js |
| insertResult | 8963 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 9002 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9011 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9013 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9019 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9020 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9028 | 1 | — | 0120-giac-3.js |
| renderHistory | 9036 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9075 | 6 | — | 0120-giac-3.js |
| drawOlder | 9081 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9099 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9103 | 12 | — | 0120-giac-3.js |
| historyItem | 9116 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9179 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9205 | 16 | — | 0120-giac-3.js |
| oneItems | 9228 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9229 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9230 | 11 | — | 0120-giac-3.js |
| oneLines | 9241 | 14 | — | 0120-giac-3.js |
| edgeFade | 9257 | 6 | — | 0120-giac-3.js |
| fadeSel | 9267 | 1 | — | 0120-giac-3.js |
| fadesIn | 9268 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9281 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9294 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9325 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9377 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9378 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9386 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9421 | 1 | — | 0120-giac-3.js |
| historyMenu | 9422 | 93 | — | 0120-giac-3.js |
| functionOfX | 9517 | 8 | — | 0120-giac-3.js |
| outerParens | 9526 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9541 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9600 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9610 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9622 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9637 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9642 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9655 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9657 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9670 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9673 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9694 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9700 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9701 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9708 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9738 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9739 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9743 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9761 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9879 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9927 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10118 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10180 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10215 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10236 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11350 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11364 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11367 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11373 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11374 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11391 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11395 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11396 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11408 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11418 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11480 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11520 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11653 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11695 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11702 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11703 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11715 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11716 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11717 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11718 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11724 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11750 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11764 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11771 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11787 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11856 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11898 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11907 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11916 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11925 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11935 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11951 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11959 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11965 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11981 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11986 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11998 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11999 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12001 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12004 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12010 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12023 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12024 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12026 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12033 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12054 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12065 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12076 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12097 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12107 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12117 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12124 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12132 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12133 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12182 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12186 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12196 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12245 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12263 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12264 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12265 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12266 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12269 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12274 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12281 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12284 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12297 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12299 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12310 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12318 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12346 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12348 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12362 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12378 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12412 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12426 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12433 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12434 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12446 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12451 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12613 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12623 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12641 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12650 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12671 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12677 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12698 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12704 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12714 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12729 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12762 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12767 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12806 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12836 | 4 | — | 0150-a-line-of-the.js |
| layers | 12840 | 17 | — | 0150-a-line-of-the.js |
| panel | 12859 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12904 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12979 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13010 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13027 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13078 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13108 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13135 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13140 | 14 | — | 0160-examples.js |
| runStarter | 13154 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13164 | 1 | — | 0160-examples.js |
| useExample | 13306 | 4 | — | 0160-examples.js |
| openExamples | 13310 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13346 | 8 | — | 0170-catalogs.js |
| readCatalog | 13361 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13427 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13435 | 7 | — | 0170-catalogs.js |
| catName | 13483 | 1 | — | 0170-catalogs.js |
| openCatalog | 13653 | 67 | — | 0170-catalogs.js |
| localName | 13725 | 8 | — | 0170-catalogs.js |
| catalogRow | 13733 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13773 | 6 | — | 0170-catalogs.js |
| argSep | 13781 | 1 | — | 0170-catalogs.js |
| syntaxText | 13782 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13793 | 4 | — | 0170-catalogs.js |
| useItem | 13797 | 5 | — | 0170-catalogs.js |
| unitText | 13840 | 5 | — | 0170-catalogs.js |
| loadSugData | 13845 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13852 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13880 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13896 | 15 | — | 0170-catalogs.js |
| unitsIn | 13913 | 14 | — | 0170-catalogs.js |
| unitNote | 13927 | 1 | — | 0170-catalogs.js |
| conversionChips | 13967 | 13 | — | 0170-catalogs.js |
| nameChips | 13982 | 40 | — | 0170-catalogs.js |
| unitCategory | 14023 | 4 | — | 0170-catalogs.js |
| showSuggest | 14027 | 11 | — | 0170-catalogs.js |
| applySuggest | 14039 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14066 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14108 | 62 | — | 0170-catalogs.js |
| argContext | 14176 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14194 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14231 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14263 | 1 | — | 0180-plot.js |
| topParts | 14265 | 12 | — | 0180-plot.js |
| topEquals | 14278 | 9 | — | 0180-plot.js |
| polarText | 14288 | 1 | — | 0180-plot.js |
| lineItems | 14290 | 28 | — | 0180-plot.js |
| equal2dKey | 14322 | 1 | — | 0180-plot.js |
| equal2dFor | 14323 | 9 | — | 0180-plot.js |
| plotItems | 14332 | 7 | — | 0180-plot.js |
| itemDefines | 14342 | 1 | — | 0180-plot.js |
| boxKind | 14357 | 1 | — | 0180-plot.js |
| tRange | 14359 | 1 | — | 0180-plot.js |
| sampleCurve | 14361 | 28 | — | 0180-plot.js |
| marchCells | 14391 | 48 | — | 0180-plot.js |
| gridAxis | 14439 | 1 | — | 0180-plot.js |
| computeImplicit | 14441 | 50 | — | 0180-plot.js |
| implicitWindow | 14492 | 8 | — | 0180-plot.js |
| shownExpr | 14503 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14515 | 1 | — | 0190-sliders.js |
| fkLetters | 14518 | 4 | — | 0190-sliders.js |
| sliderLetters | 14522 | 10 | — | 0190-sliders.js |
| withSliders | 14533 | 4 | — | 0190-sliders.js |
| sliderOf | 14540 | 9 | — | 0190-sliders.js |
| sliderSet | 14549 | 5 | — | 0190-sliders.js |
| sliderValues | 14554 | 5 | — | 0190-sliders.js |
| sliderShown | 14559 | 1 | — | 0190-sliders.js |
| sliderBox | 14562 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14690 | 22 | — | 0190-sliders.js |
| sliderGif | 14714 | 39 | — | 0190-sliders.js |
| frameWithBand | 14754 | 12 | — | 0190-sliders.js |
| closedCurve | 14768 | 6 | — | 0190-sliders.js |
| selfCrossings | 14780 | 35 | — | 0190-sliders.js |
| crossesItself | 14815 | 40 | — | 0190-sliders.js |
| polarCover | 14864 | 42 | — | 0190-sliders.js |
| overlapShare | 14906 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14946 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14977 | 1 | — | 0190-sliders.js |
| curveValue | 14978 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14999 | 23 | — | 0190-sliders.js |
| computeCurves | 15022 | 12 | — | 0190-sliders.js |
| curvesBox | 15035 | 8 | — | 0190-sliders.js |
| drawCurves | 15043 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15063 | 10 | — | 0190-sliders.js |
| openPlot | 15073 | 213 | — | 0190-sliders.js |
| openPlotWith | 15294 | 30 | — | 0190-sliders.js |
| askEngine | 15329 | 4 | — | 0190-sliders.js |
| askNumber | 15338 | 4 | — | 0190-sliders.js |
| askText | 15344 | 1 | — | 0190-sliders.js |
| withoutC | 15348 | 8 | — | 0190-sliders.js |
| applyPending | 15357 | 45 | — | 0190-sliders.js |
| compute | 15402 | 98 | — | 0190-sliders.js |
| autoView | 15500 | 50 | — | 0190-sliders.js |
| ctlRoom | 15551 | 4 | — | 0190-sliders.js |
| withoutRoom | 15556 | 5 | — | 0190-sliders.js |
| gifRoom | 15562 | 5 | — | 0190-sliders.js |
| niceStep | 15567 | 6 | — | 0190-sliders.js |
| fmt | 15574 | 7 | — | 0190-sliders.js |
| gridValues | 15583 | 8 | — | 0190-sliders.js |
| viewOk | 15592 | 4 | — | 0190-sliders.js |
| draw | 15596 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15707 | 27 | — | 0190-sliders.js |
| shortValue | 15736 | 10 | — | 0190-sliders.js |
| zoom | 15746 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15777 | 134 | — | 0190-sliders.js |
| showPoint | 15911 | 22 | — | 0190-sliders.js |
| setItems | 15934 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15966 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16014 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16015 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16020 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16036 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16040 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16041 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16056 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16085 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16099 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16124 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16186 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16191 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16192 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16194 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16198 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16210 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16224 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16230 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16239 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16265 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16283 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16307 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16319 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16328 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16331 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16333 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16341 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16361 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16384 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16392 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16394 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16408 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16434 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16436 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16442 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16464 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16466 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16486 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16509 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16515 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16522 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16544 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16575 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16581 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16591 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16623 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16643 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16645 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16655 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16673 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16681 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16688 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16705 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16717 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16730 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16732 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16737 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16743 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16744 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16746 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16747 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16754 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16764 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16772 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16824 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16845 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16850 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16858 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16873 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16905 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16974 | 65 | — | 0230-area.js |
| syncAreaBox | 17040 | 8 | — | 0230-area.js |
| setAreaOpen | 17050 | 11 | — | 0230-area.js |
| revToggled | 17063 | 11 | — | 0230-area.js |
| revFailed | 17082 | 6 | — | 0230-area.js |
| revLit | 17088 | 1 | — | 0230-area.js |
| revTo3d | 17089 | 25 | — | 0230-area.js |
| revHint | 17116 | 13 | — | 0230-area.js |
| revReady | 17131 | 7 | — | 0230-area.js |
| buildShapes | 17142 | 27 | — | 0230-area.js |
| buildShapes2d | 17169 | 1 | — | 0230-area.js |
| drawShape2d | 17172 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17184 | 23 | — | 0230-area.js |
| areaG | 17207 | 1 | — | 0230-area.js |
| areaTyped | 17211 | 1 | — | 0230-area.js |
| areaPairChanged | 17212 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17284 | 16 | — | 0230-area.js |
| findCrossings | 17304 | 44 | — | 0230-area.js |
| crossingsOver | 17351 | 12 | — | 0230-area.js |
| short | 17364 | 1 | — | 0230-area.js |
| splitRoots | 17366 | 8 | — | 0230-area.js |
| computeArea | 17377 | 12 | — | 0230-area.js |
| areaNotDrawn | 17390 | 10 | — | 0230-area.js |
| areaKey | 17401 | 4 | — | 0230-area.js |
| showAreaMode | 17405 | 7 | — | 0230-area.js |
| setAreaMode | 17412 | 11 | — | 0230-area.js |
| revealArea | 17424 | 9 | — | 0230-area.js |
| computeAreaOnly | 17434 | 95 | — | 0230-area.js |
| seriesY | 17531 | 11 | — | 0230-area.js |
| drawArea | 17542 | 88 | — | 0230-area.js |
| fmtK | 17631 | 5 | — | 0230-area.js |
| revState | 17637 | 4 | — | 0230-area.js |
| revUndoable | 17641 | 12 | — | 0230-area.js |
| revRestore | 17653 | 7 | — | 0230-area.js |
| revOpen | 17661 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17680 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17681 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17683 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17688 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17700 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17703 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17716 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17731 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17780 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17787 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17794 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17805 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17828 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17849 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17863 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17873 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17877 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17932 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17934 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18080 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18107 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18198 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18344 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18376 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18389 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18405 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18406 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18408 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18420 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18433 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18440 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18444 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18455 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18661 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18678 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18844 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18862 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18865 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18889 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18909 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18916 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18941 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18954 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19020 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19133 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19168 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19181 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19211 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19233 | 1 | — | 0260-volume.js |
| shapeTo3d | 19235 | 7 | — | 0260-volume.js |
| buildVolume3d | 19242 | 146 | — | 0260-volume.js |
| volumeAuto | 19390 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19402 | 7 | — | 0260-volume.js |
| drawSphere | 19411 | 26 | — | 0260-volume.js |
| clearVolume | 19438 | 8 | — | 0260-volume.js |
| setVolumeShade | 19448 | 15 | — | 0260-volume.js |
| solidNow | 19471 | 7 | — | 0260-volume.js |
| showSolidValues | 19478 | 17 | — | 0260-volume.js |
| solidRefresh | 19496 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19501 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19508 | 30 | — | 0260-volume.js |
| volumeSetup | 19539 | 10 | — | 0260-volume.js |
| realRegion | 19559 | 10 | — | 0260-volume.js |
| findRealRegion | 19569 | 58 | — | 0260-volume.js |
| signChanges | 19628 | 9 | — | 0260-volume.js |
| polar | 19637 | 1 | — | 0260-volume.js |
| regionExpr | 19640 | 6 | — | 0260-volume.js |
| regionNumeric | 19648 | 10 | — | 0260-volume.js |
| regionDigits | 19659 | 1 | — | 0260-volume.js |
| regionExact | 19665 | 1 | — | 0260-volume.js |
| regionIntegral | 19668 | 8 | — | 0260-volume.js |
| aboutValue | 19677 | 1 | — | 0260-volume.js |
| computeVolume | 19680 | 32 | — | 0260-volume.js |
| encOffer | 19715 | 9 | — | 0260-volume.js |
| computeSurface | 19726 | 71 | — | 0260-volume.js |
| encD | 19820 | 1 | — | 0260-volume.js |
| encGrid | 19822 | 5 | — | 0260-volume.js |
| encParts | 19828 | 22 | — | 0260-volume.js |
| encEdge | 19852 | 14 | — | 0260-volume.js |
| nearSimples | 19867 | 12 | — | 0260-volume.js |
| nearSimple | 19879 | 1 | — | 0260-volume.js |
| shiftSq | 19881 | 1 | — | 0260-volume.js |
| encValues | 19883 | 1 | — | 0260-volume.js |
| encRound | 19885 | 39 | — | 0260-volume.js |
| encRect | 19926 | 33 | — | 0260-volume.js |
| encSum | 19961 | 28 | — | 0260-volume.js |
| encNumeric | 19991 | 6 | — | 0260-volume.js |
| encText | 19998 | 12 | — | 0260-volume.js |
| encExpr | 20012 | 13 | — | 0260-volume.js |
| encIntegral | 20027 | 20 | — | 0260-volume.js |
| encRegion | 20050 | 34 | — | 0260-volume.js |
| computeEnclosed | 20085 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20175 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20176 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20189 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20201 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20222 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20224 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20324 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20397 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20414 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20414 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20416 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20424 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20439 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20447 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20453 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20488 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20498 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20510 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20594 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20600 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20609 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20688 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20690 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20699 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20724 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20755 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20821 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20841 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20854 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20865 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20866 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20872 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20930 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20931 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20931 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20932 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20933 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20934 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20935 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20972 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20986 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20987 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20993 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21017 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21026 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21061 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21068 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21071 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21078 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21096 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21103 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21131 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21137 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21138 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21328 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21341 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21391 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21399 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21415 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21449 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21467 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21468 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21475 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21481 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21493 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21498 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21513 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21532 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21553 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21603 | 10 | — | 0290-3d-plot-1.js |
| labText | 21614 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21617 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21618 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21629 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21644 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21649 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21668 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21683 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21712 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21714 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21716 | 1 | — | 0290-3d-plot-1.js |
| digits | 21718 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21728 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21732 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21739 | 29 | — | 0290-3d-plot-1.js |
| digText | 21769 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21778 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21780 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21782 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21786 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21798 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21878 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21887 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21903 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21910 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22083 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22110 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22139 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22160 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22172 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22185 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22198 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22256 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22259 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22288 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22366 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22397 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22438 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22483 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22490 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22496 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22505 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22510 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22516 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22517 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22518 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22522 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22523 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22524 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22532 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22584 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22608 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22665 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22695 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22728 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22752 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22759 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22818 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22825 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23036 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23055 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23098 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23101 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23102 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23104 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23108 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23114 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23229 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23278 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23298 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23433 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23446 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23503 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23624 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23789 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23832 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24033 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24054 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24056 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24067 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24086 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24117 | 1 | — | 0310-3d-plot-3.js |
| pp | 24119 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24122 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24129 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24139 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24146 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24184 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24224 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24232 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24239 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24269 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24271 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24278 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24295 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24309 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24384 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24499 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24569 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24598 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24651 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24676 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24735 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24747 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24999 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25003 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25790 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25803 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25824 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25855 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26075 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26076 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26078 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26087 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26088 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26090 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26093 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26094 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26100 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26111 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26112 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26125 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26158 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26172 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26192 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26215 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26239 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26259 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26276 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26281 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26287 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26301 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26302 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26319 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26345 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26359 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26383 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26396 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26423 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26967 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26973 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26977 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26978 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26979 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26985 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27004 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27062 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27066 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27072 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27080 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27093 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27298 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27355 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27358 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27361 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27362 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27363 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27389 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27396 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27408 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27417 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27437 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27460 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27466 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27470 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27489 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27527 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27571 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27605 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27607 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27608 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27614 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27616 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27628 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27641 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27653 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27664 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27683 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27696 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27718 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27725 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27737 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27742 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27787 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27815 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27830 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27878 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28126 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28151 | 14 | — | 0380-user-definitions.js |
| noteNames | 28166 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28185 | 8 | — | 0380-user-definitions.js |
| noArgument | 28194 | 1 | — | 0380-user-definitions.js |
| savedForm | 28196 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28201 | 30 | — | 0380-user-definitions.js |
| renameDef | 28235 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28246 | 5 | — | 0380-user-definitions.js |
| defsNow | 28284 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28290 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28306 | 1 | — | 0380-user-definitions.js |
| openDefs | 28307 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28462 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28470 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28489 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28517 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28527 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28528 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28537 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28548 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28558 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28602 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28623 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28635 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28648 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28661 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28662 | 28 | — | 0400-history-search-selection.js |
| selKey | 28695 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28696 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28720 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28745 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28753 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28782 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28789 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28803 | 15 | — | 0400-history-search-selection.js |
| selMore | 28818 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28891 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28896 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28908 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28909 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28925 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28934 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28964 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28978 | 7 | — | 0410-memory-keys.js |
| showMemory | 28985 | 12 | — | 0410-memory-keys.js |
| memOp | 29003 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29023 | 1 | — | 0410-memory-keys.js |
| memRecall | 29032 | 3 | — | 0410-memory-keys.js |
| memAdd | 29037 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29107 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29122 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29139 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29144 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29161 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29171 | 5 | — | 0420-what-is-new.js |
| CARDS | 29178 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29186 | 5 | — | 0420-what-is-new.js |
| closeNews | 29193 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29194 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29238 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29261 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29262 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29265 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29276 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29278 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29306 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29312 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29320 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29325 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29334 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29384 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29386 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29402 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29412 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29422 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29430 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29432 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29453 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29475 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29493 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29502 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29519 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29522 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29528 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29537 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29547 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29558 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29583 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29587 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29594 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29615 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29616 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29630 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29636 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29642 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29657 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29761 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29768 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29796 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29802 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29811 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29818 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29825 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29831 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29836 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29841 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29842 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29843 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29852 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29857 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29868 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29875 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29899 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29902 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29919 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29950 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29960 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29965 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29968 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29971 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29975 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29986 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30005 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30227 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30244 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30246 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30254 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30258 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30265 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30274 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30281 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30288 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30311 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30312 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30316 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30328 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30342 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30404 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30437 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30524 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30537 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30574 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30576 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30578 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30581 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30588 | 1 | — | 0440-everyday-calculations.js |
| grown | 30591 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30593 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30672 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30674 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30713 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30720 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30722 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30723 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30725 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30725 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30727 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30729 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30732 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30736 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30736 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30738 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30739 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30740 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30742 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30744 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30757 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30761 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30762 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30766 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30825 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30835 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30845 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30943 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31017 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31066 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31143 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31187 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31197 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31257 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31264 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31266 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31286 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31287 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31288 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31290 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31293 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31294 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31340 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31355 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31359 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31365 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31371 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31418 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31434 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31436 | 5 | — | 0460-statistics-1.js |
| statNum | 31442 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31457 | 5 | — | 0460-statistics-1.js |
| statVal | 31466 | 4 | — | 0460-statistics-1.js |
| statPlain | 31478 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31489 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31501 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31513 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31526 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31533 | 4 | — | 0460-statistics-1.js |
| statMedian | 31543 | 1 | — | 0460-statistics-1.js |
| statSum | 31547 | 5 | — | 0460-statistics-1.js |
| statOne | 31553 | 17 | — | 0460-statistics-1.js |
| allSame | 31573 | 1 | — | 0460-statistics-1.js |
| statLine | 31576 | 17 | — | 0460-statistics-1.js |
| statR2 | 31595 | 10 | — | 0460-statistics-1.js |
| statModels | 31606 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31723 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31737 | 1 | — | 0460-statistics-1.js |
| notePut | 31738 | 1 | — | 0460-statistics-1.js |
| noteSum | 31739 | 1 | — | 0460-statistics-1.js |
| cellPut | 31742 | 1 | — | 0460-statistics-1.js |
| cellSum | 31743 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31744 | 21 | — | 0460-statistics-1.js |
| slipKey | 31793 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31795 | 155 | — | 0460-statistics-1.js |
| importDecode | 31967 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31985 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32006 | 7 | — | 0460-statistics-1.js |
| importParse | 32014 | 33 | — | 0460-statistics-1.js |
| importFailText | 32047 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32061 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32076 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32152 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32176 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32182 | 2 | — | 0460-statistics-1.js |
| noteWord | 32186 | 1 | — | 0460-statistics-1.js |
| noteUses | 32188 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32202 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32892 | 9 | — | 0470-statistics-2.js |
| DISTS | 32902 | 7 | — | 0470-statistics-2.js |
| distCheck | 32911 | 7 | — | 0470-statistics-2.js |
| distPdf | 32919 | 14 | — | 0470-statistics-2.js |
| distMoments | 32954 | 7 | — | 0470-statistics-2.js |
| distRange | 32961 | 8 | — | 0470-statistics-2.js |
| distExpr | 32975 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32990 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33010 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33053 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33081 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33097 | 8 | — | 0470-statistics-2.js |
| tickNum | 33105 | 1 | — | 0470-statistics-2.js |
| binStep | 33109 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33120 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33122 | 1 | — | 0470-statistics-2.js |
| statsNow | 33128 | 1 | — | 0470-statistics-2.js |
| statsWith | 33135 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33147 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33170 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33184 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33938 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33944 | 5 | — | 0470-statistics-2.js |
| unitKind | 33962 | 1 | — | 0470-statistics-2.js |
| convUnits | 33965 | 1 | — | 0470-statistics-2.js |
| unitShort | 33967 | 1 | — | 0470-statistics-2.js |
| unitName | 33969 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33971 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33972 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33974 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33976 | 4 | — | 0470-statistics-2.js |
| plainText | 33986 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33988 | 6 | — | 0470-statistics-2.js |
| currencySign | 33995 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34002 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34008 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34010 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34013 | 1 | — | 0470-statistics-2.js |
| unitParts | 34015 | 13 | — | 0470-statistics-2.js |
| unitWords | 34029 | 1 | — | 0470-statistics-2.js |
| unitFind | 34031 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34053 | 33 | — | 0470-statistics-2.js |
| openConverter | 34088 | 5 | — | 0470-statistics-2.js |
| convertPane | 34100 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34107 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34569 | 6 | — | 0480-tools-1.js |
| toolTexts | 34580 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34593 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34602 | 4 | — | 0480-tools-1.js |
| toolMoment | 34611 | 1 | — | 0480-tools-1.js |
| toolCopy | 34612 | 1 | — | 0480-tools-1.js |
| toolKeep | 34613 | 1 | — | 0480-tools-1.js |
| toolMemo | 34615 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34616 | 1 | — | 0480-tools-1.js |
| itApi | 34617 | 8 | — | 0480-tools-1.js |
| loadCAD | 34626 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34632 | 4 | — | 0480-tools-1.js |
| cadApi | 34636 | 12 | — | 0480-tools-1.js |
| openCAD | 34648 | 4 | — | 0480-tools-1.js |
| pickCad | 34654 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34679 | 8 | — | 0480-tools-1.js |
| cadArrived | 34687 | 26 | — | 0480-tools-1.js |
| loadAR | 34714 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34717 | 4 | — | 0480-tools-1.js |
| arApi | 34723 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34730 | 3 | — | 0480-tools-1.js |
| loadTech | 34736 | 4 | — | 0480-tools-1.js |
| jsonOf | 34740 | 1 | — | 0480-tools-1.js |
| techApi | 34741 | 23 | — | 0480-tools-1.js |
| openTech | 34764 | 3 | — | 0480-tools-1.js |
| openToolLine | 34768 | 1 | — | 0480-tools-1.js |
| itKindOf | 34773 | 17 | — | 0480-tools-1.js |
| itWork | 34790 | 4 | — | 0480-tools-1.js |
| itPreview | 34795 | 8 | — | 0480-tools-1.js |
| itCommit | 34804 | 13 | — | 0480-tools-1.js |
| updateItBand | 34820 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34836 | 3 | — | 0480-tools-1.js |
| useTool | 34839 | 12 | — | 0480-tools-1.js |
| toolRow | 34851 | 5 | — | 0480-tools-1.js |
| openTools | 34857 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34925 | 2 | — | 0480-tools-1.js |
| PV | 34928 | 23 | — | 0480-tools-1.js |
| PHYS | 34953 | 146 | — | 0480-tools-1.js |
| typedSig | 35101 | 8 | — | 0480-tools-1.js |
| sigRound | 35113 | 17 | — | 0480-tools-1.js |
| unitShow | 35131 | 1 | — | 0480-tools-1.js |
| supNum | 35132 | 1 | — | 0480-tools-1.js |
| unitDim | 35135 | 8 | — | 0480-tools-1.js |
| closedExpr | 35146 | 1 | — | 0480-tools-1.js |
| physValue | 35147 | 16 | — | 0480-tools-1.js |
| physParse | 35164 | 6 | — | 0480-tools-1.js |
| physAsk | 35183 | 1 | — | 0480-tools-1.js |
| physGate | 35185 | 21 | — | 0480-tools-1.js |
| physSolve | 35206 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35258 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35455 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35456 | 1 | — | 0480-tools-1.js |
| prRng | 35459 | 5 | — | 0480-tools-1.js |
| prGcd | 35464 | 1 | — | 0480-tools-1.js |
| prQ | 35465 | 1 | — | 0480-tools-1.js |
| prQtext | 35466 | 1 | — | 0480-tools-1.js |
| prPoly | 35469 | 9 | — | 0480-tools-1.js |
| prMake | 35479 | 75 | — | 0480-tools-1.js |
| prSteps | 35555 | 1 | — | 0480-tools-1.js |
| prAsk | 35556 | 6 | — | 0480-tools-1.js |
| prAnswer | 35563 | 8 | — | 0480-tools-1.js |
| prParts | 35572 | 7 | — | 0480-tools-1.js |
| prJudge | 35580 | 23 | — | 0480-tools-1.js |
| prHint | 35604 | 11 | — | 0480-tools-1.js |
| prRedo | 35615 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35616 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35617 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35621 | 2 | — | 0480-tools-1.js |
| prIsIT | 35623 | 1 | — | 0480-tools-1.js |
| prSub | 35624 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35625 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35626 | 76 | — | 0480-tools-1.js |
| prAskIT | 35702 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35728 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35740 | 18 | — | 0480-tools-1.js |
| prHintIT | 35759 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35787 | 32 | — | 0480-tools-1.js |
| itGoName | 35935 | 6 | — | 0490-tools-2.js |
| itGo | 35941 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35946 | 23 | — | 0490-tools-2.js |
| openITIndex | 35969 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35983 | 13 | — | 0490-tools-2.js |
| prPrint | 35996 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36006 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36116 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36200 | 1 | — | 0490-tools-2.js |
| cardOf | 36209 | 1 | — | 0490-tools-2.js |
| levelName | 36210 | 1 | — | 0490-tools-2.js |
| openLearn | 36211 | 31 | — | 0490-tools-2.js |
| cardGraph | 36243 | 37 | — | 0490-tools-2.js |
| cardExample | 36284 | 18 | — | 0490-tools-2.js |
| cardSection | 36302 | 1 | — | 0490-tools-2.js |
| symLearned | 36319 | 1 | — | 0490-tools-2.js |
| symDictInto | 36320 | 25 | — | 0490-tools-2.js |
| symExample | 36349 | 7 | — | 0490-tools-2.js |
| symSlider | 36357 | 28 | — | 0490-tools-2.js |
| openSymCard | 36386 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36413 | 33 | — | 0490-tools-2.js |
| openCard | 36447 | 35 | — | 0490-tools-2.js |
| autoArgs | 36483 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36484 | 27 | — | 0490-tools-2.js |
| keyWhere | 36515 | 8 | — | 0490-tools-2.js |
| howShown | 36523 | 1 | — | 0490-tools-2.js |
| howGo | 36524 | 1 | — | 0490-tools-2.js |
| howRow | 36525 | 9 | — | 0490-tools-2.js |
| cardForLine | 36535 | 24 | — | 0490-tools-2.js |
| cardKeys | 36560 | 1 | — | 0490-tools-2.js |
| cardHow | 36565 | 7 | — | 0490-tools-2.js |
| lsE | 36573 | 1 | — | 0490-tools-2.js |
| lsS | 36574 | 1 | — | 0490-tools-2.js |
| ownText | 36576 | 1 | — | 0490-tools-2.js |
| lessonFill | 36587 | 10 | — | 0490-tools-2.js |
| prHow | 36599 | 1 | — | 0490-tools-2.js |
| unitSheet | 36602 | 10 | — | 0490-tools-2.js |
| newestLine | 36615 | 1 | — | 0490-tools-2.js |
| openToolId | 36616 | 1 | — | 0490-tools-2.js |
| open3dTry | 36625 | 7 | — | 0490-tools-2.js |
| needLine | 36632 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36633 | 36 | — | 0490-tools-2.js |
| openAppCard | 36669 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36688 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36693 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36701 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36713 | 8 | — | 0500-lists.js |
| openLists | 36721 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36745 | 2 | — | 0510-result-actions.js |
| copyActs | 36747 | 1 | — | 0510-result-actions.js |
| valueSheet | 36748 | 6 | — | 0510-result-actions.js |
| resultSheet | 36762 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36775 | 7 | — | 0510-result-actions.js |
| keepResult | 36790 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36800 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36976 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37184 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37226 | 1 | — | 0520-settings.js |
| updateChips | 37227 | 12 | — | 0520-settings.js |
| fitBar | 37247 | 6 | — | 0520-settings.js |
| fitEntry | 37272 | 28 | — | 0520-settings.js |
| fieldInSight | 37302 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37312 | 10 | — | 0520-settings.js |
| precisionOther | 37323 | 6 | — | 0520-settings.js |
| cycle | 37329 | 7 | — | 0520-settings.js |
| quickNow | 37340 | 1 | — | 0520-settings.js |
| quickSheet | 37341 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37363 | 6 | — | 0520-settings.js |
| saveSettings | 37374 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37392 | 5 | — | 0530-about.js |
| shareApp | 37398 | 6 | — | 0530-about.js |
| sendFeedback | 37406 | 9 | — | 0530-about.js |
| openAbout | 37415 | 53 | — | 0530-about.js |
| loadLicenses | 37469 | 10 | — | 0530-about.js |
| openLicenses | 37479 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37508 | 1 | — | 0540-pro.js |
| proPrompt | 37514 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37551 | 5 | — | 0540-pro.js |
| openTerms | 37559 | 1 | — | 0540-pro.js |
| cautionLine | 37565 | 4 | — | 0540-pro.js |
| joinSentences | 37570 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37575 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37587 | 1 | — | 0540-pro.js |
| PRO_LINE | 37589 | 24 | — | 0540-pro.js |
| PRO_INFO | 37614 | 32 | — | 0540-pro.js |
| proFeatures | 37650 | 7 | — | 0540-pro.js |
| proIco | 37680 | 6 | — | 0540-pro.js |
| freeFeatures | 37687 | 6 | — | 0540-pro.js |
| openPro | 37693 | 7 | — | 0540-pro.js |
| proStrip | 37704 | 18 | — | 0540-pro.js |
| fillPro | 37722 | 78 | — | 0540-pro.js |
| buyPro | 37800 | 4 | — | 0540-pro.js |
| restorePro | 37804 | 5 | — | 0540-pro.js |
| proChanged | 37810 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37826 | 30 | — | 0550-export.js |
| plainNumber | 37861 | 4 | — | 0550-export.js |
| clearHistImport | 37873 | 4 | histImport | 0550-export.js |
| importHistory | 37877 | 6 | histImport | 0550-export.js |
| csvContext | 37898 | 6 | — | 0550-export.js |
| readContext | 37904 | 13 | — | 0550-export.js |
| mapSnapshot | 37917 | 1 | — | 0550-export.js |
| fitFormOk | 37922 | 1 | — | 0550-export.js |
| histArith | 37923 | 1 | — | 0550-export.js |
| histValueOk | 37924 | 1 | — | 0550-export.js |
| saysExact | 37927 | 1 | — | 0550-export.js |
| keptValueOk | 37928 | 1 | — | 0550-export.js |
| histDec | 37936 | 1 | — | 0550-export.js |
| histKindCell | 37944 | 1 | — | 0550-export.js |
| histValueCell | 37952 | 1 | — | 0550-export.js |
| histSolFits | 37955 | 9 | — | 0550-export.js |
| histValueFits | 37967 | 21 | — | 0550-export.js |
| histToolFromFile | 37992 | 15 | — | 0550-export.js |
| exprForm | 38011 | 1 | — | 0550-export.js |
| histKeyExpr | 38012 | 1 | — | 0550-export.js |
| histFromComma | 38014 | 7 | — | 0550-export.js |
| histFromFile | 38025 | 6 | — | 0550-export.js |
| histExprFromFile | 38034 | 4 | — | 0550-export.js |
| histMinute | 38040 | 1 | — | 0550-export.js |
| histFileSame | 38053 | 23 | — | 0550-export.js |
| histAnswerKey | 38079 | 6 | — | 0550-export.js |
| histSameLine | 38088 | 2 | — | 0550-export.js |
| renumberRead | 38094 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38109 | 6 | — | 0550-export.js |
| parseHistoryFile | 38116 | 98 | — | 0550-export.js |
| histCsvKey | 38239 | 1 | — | 0550-export.js |
| readHistoryFile | 38248 | 85 | histPinned | 0550-export.js |
| historyFileText | 38337 | 1 | — | 0550-export.js |
| exportHistory | 38340 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38364 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38369 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38377 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38387 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38393 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38402 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38420 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38450 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38473 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38485 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38496 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38534 | 7 | — | 0570-back-pause.js |
| resetKeys | 38545 | 5 | — | 0570-back-pause.js |
| resetSheet | 38550 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38575 | 12 | — | 0570-back-pause.js |
| undoReady | 38589 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38593 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38595 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38598 | 7 | — | 0570-back-pause.js |
| resetAll | 38605 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38635 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38644 | 23 | — | 0570-back-pause.js |
| defsOf | 38667 | 1 | — | 0570-back-pause.js |
| namesGone | 38669 | 10 | — | 0570-back-pause.js |
| putBackLater | 38682 | 7 | — | 0570-back-pause.js |
| lostSheet | 38691 | 10 | — | 0570-back-pause.js |
| resetUndo | 38701 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38762 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38771 | 4 | — | 0570-back-pause.js |
| plainObj | 38775 | 1 | — | 0570-back-pause.js |
| keptInner | 38777 | 1 | — | 0570-back-pause.js |
| nameOk | 38779 | 1 | — | 0570-back-pause.js |
| textOk | 38780 | 1 | — | 0570-back-pause.js |
| defVarOk | 38781 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38782 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38785 | 2 | — | 0570-back-pause.js |
| backupValue | 38788 | 57 | — | 0570-back-pause.js |
| backupCheck | 38848 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38897 | 4 | — | 0570-back-pause.js |
| utf8Size | 38922 | 10 | — | 0570-back-pause.js |
| megabytes | 38932 | 1 | — | 0570-back-pause.js |
| groupedInt | 38933 | 1 | — | 0570-back-pause.js |
| backupOver | 38935 | 35 | — | 0570-back-pause.js |
| backupData | 38971 | 24 | — | 0570-back-pause.js |
| backupExport | 38995 | 31 | — | 0570-back-pause.js |
| backupSaved | 39027 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39041 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39059 | 13 | — | 0570-back-pause.js |
| backupArrived | 39073 | 7 | — | 0570-back-pause.js |
| backupSheet | 39081 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39111 | 1 | — | 0570-back-pause.js |
| defineEach | 39113 | 13 | — | 0570-back-pause.js |
| backupApply | 39126 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39177 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39178 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39211 | 3 | — | 0580-boot.js |
| activeSkin | 39214 | 1 | — | 0580-boot.js |
| skinFace | 39216 | 6 | — | 0580-boot.js |
| openSettingAt | 39223 | 8 | — | 0580-boot.js |
| openThemes | 39232 | 5 | — | 0580-boot.js |
| closeSkinTip | 39242 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39243 | 21 | skinTip | 0580-boot.js |
| tellBars | 39267 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39277 | 7 | — | 0580-boot.js |
| addKeyHint | 39285 | 4 | — | 0580-boot.js |
| syncKeyHints | 39289 | 6 | — | 0580-boot.js |
| fitKeyHints | 39297 | 13 | — | 0580-boot.js |
| applyTheme | 39311 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39342 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39367 | 19 | — | 0580-boot.js |
| chooseLanguage | 39389 | 5 | — | 0580-boot.js |
| langAutoLabel | 39395 | 5 | — | 0580-boot.js |
| langAutoNote | 39400 | 1 | — | 0580-boot.js |
| setLanguage | 39401 | 27 | — | 0580-boot.js |
| laterScript | 39457 | 23 | — | 0580-boot.js |
| holdTaps | 39482 | 18 | — | 0580-boot.js |
| readKatex | 39501 | 19 | — | 0580-boot.js |
| afterStart | 39521 | 1 | — | 0580-boot.js |
| boot | 39522 | 34 | — | 0580-boot.js |
| startEngine | 39558 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39560 | 46 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39606 | 7 | — | 0580-boot.js |
