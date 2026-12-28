# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,678、ページの関数の一番上の関数 1,821、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25031 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33230 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32248 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26451 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5966 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34153 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24775 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27906 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30033 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15098 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37015 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18483 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27121 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23860 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9952 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21166 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35304 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22853 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21938 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18706 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12476 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23652 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31841 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28335 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19270 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34999 | 146 | tools | 0480-tools-1.js |
| revShells | 17962 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18226 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5262 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15802 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12646 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1939 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2934 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1760 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11694 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1946 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2439 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28516 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9060 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2901 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28629 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32120 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1943 | 61 | 2 | keepLine, releaseKept |
| histSel | 1920 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1948 | 8 | 2 | liveCell, liveCellOff |
| page | 2230 | 8 | 2 | setPage, settingsChanged |
| sugData | 13838 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1922 | 5 | 2 | memAdd, memOp |
| backupTip | 39215 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1920 | 4 | 2 | closeNews, showNews |
| fromBand | 1949 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5888 | 4 | 2 | commit, commitWork |
| stopping | 5888 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39280 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1920 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1948 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2019 | 2 | 2 | autoFold, foldKeys |
| refitT | 909 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 995 | 1 | 2 | openSettings, saveSettings |
| livePending | 1947 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3727 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5888 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13159 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13838 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37909 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38523 | 1 | 2 | fileSaved, saveText |
| S | 958 | 81 | 1 | openSettings |
| NF | 1027 | 46 | 1 | applyNumFmt |
| commaMode | 1027 | 31 | 1 | applyNumFmt |
| engineReady | 3727 | 13 | 1 | tryEngine |
| ansNos | 1778 | 10 | 1 | setAnsNos |
| PRO | 1318 | 6 | 1 | proChanged |
| dualKeys | 2439 | 6 | 1 | applyDualKeys |
| keysFolded | 2483 | 6 | 1 | foldKeys |
| rpnKeys | 2394 | 5 | 1 | buildKeypad |
| histTouching | 1962 | 4 | 1 | histTouchEnd |
| digitsSeen | 29449 | 4 | 1 | digitsMark |
| histReveal | 1952 | 3 | 1 | revealHistLine |
| pinch | 2079 | 3 | 1 | bindPinch |
| engineName | 37421 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1947 | 2 | 1 | showPreview |
| progEl | 2611 | 2 | 1 | progBand |
| rpnEl | 2811 | 2 | 1 | rpnPaint |
| previewTimer | 3727 | 2 | 1 | exprChanged |
| busyTimer | 5888 | 2 | 1 | commitWork |
| flashTimer | 6259 | 2 | 1 | flashRecorded |
| iRad | 16216 | 2 | 1 | computeCurveSolid |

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
| firstModes | 3539 | 5 | — | 0086-key-modes.js |
| kmTitle | 3552 | 1 | — | 0086-key-modes.js |
| kmChoose | 3553 | 5 | — | 0086-key-modes.js |
| kmSet | 3558 | 4 | — | 0086-key-modes.js |
| kmSync | 3563 | 23 | — | 0086-key-modes.js |
| kmLeave | 3587 | 1 | — | 0086-key-modes.js |
| focusExpr | 3588 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3602 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3622 | 9 | — | 0090-elements-2.js |
| givenExpr | 3638 | 54 | — | 0090-elements-2.js |
| stopped | 3693 | 1 | — | 0090-elements-2.js |
| partOnly | 3695 | 14 | — | 0090-elements-2.js |
| leftOver | 3710 | 4 | — | 0090-elements-2.js |
| normalizeField | 3717 | 7 | — | 0090-elements-2.js |
| draftNow | 3729 | 1 | — | 0090-elements-2.js |
| noteField | 3734 | 9 | — | 0090-elements-2.js |
| stepField | 3743 | 13 | — | 0090-elements-2.js |
| syncTyping | 3779 | 1 | — | 0090-elements-2.js |
| exprChanged | 3780 | 21 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3803 | 1 | — | 0090-elements-2.js |
| asRead | 3804 | 1 | — | 0090-elements-2.js |
| treeProblem | 3812 | 28 | — | 0090-elements-2.js |
| isOpen | 3841 | 1 | — | 0090-elements-2.js |
| updateMathView | 3845 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3878 | 9 | — | 0090-elements-2.js |
| mathMarks | 3890 | 9 | — | 0090-elements-2.js |
| naturalSource | 3905 | 8 | — | 0090-elements-2.js |
| revealAt | 3913 | 10 | — | 0090-elements-2.js |
| revealIn | 3924 | 5 | — | 0090-elements-2.js |
| inputNotes | 3975 | 72 | — | 0090-elements-2.js |
| withNotes | 4049 | 10 | — | 0090-elements-2.js |
| previewFor | 4061 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4086 | 9 | — | 0090-elements-2.js |
| previewRefs | 4098 | 9 | — | 0090-elements-2.js |
| stopPreview | 4109 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4110 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4149 | 17 | — | 0090-elements-2.js |
| resultOf | 4168 | 1 | — | 0090-elements-2.js |
| shownText | 4169 | 6 | — | 0090-elements-2.js |
| displayResult | 4175 | 7 | — | 0090-elements-2.js |
| typedAgain | 4186 | 5 | — | 0090-elements-2.js |
| copyResultText | 4191 | 5 | — | 0090-elements-2.js |
| latexOf | 4199 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4233 | 20 | — | 0090-elements-2.js |
| ungroupText | 4255 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4261 | 4 | — | 0090-elements-2.js |
| resultText | 4265 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4276 | 40 | — | 0090-elements-2.js |
| supText | 4329 | 1 | — | 0090-elements-2.js |
| topApprox | 4331 | 13 | — | 0090-elements-2.js |
| answerWords | 4347 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4355 | 1 | — | 0090-elements-2.js |
| solved | 4356 | 1 | — | 0090-elements-2.js |
| resultLines | 4365 | 7 | — | 0090-elements-2.js |
| hasUnits | 4373 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4381 | 7 | — | 0090-elements-2.js |
| numberNodes | 4391 | 41 | — | 0090-elements-2.js |
| plainInto | 4433 | 14 | — | 0090-elements-2.js |
| groupText | 4453 | 14 | — | 0090-elements-2.js |
| mathWords | 4471 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4535 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4566 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4603 | 13 | — | 0090-elements-2.js |
| showResult | 4617 | 9 | — | 0090-elements-2.js |
| nearFit | 4626 | 12 | — | 0090-elements-2.js |
| showOnly | 4638 | 20 | — | 0090-elements-2.js |
| showReply | 4658 | 1 | — | 0090-elements-2.js |
| fitLines | 4661 | 37 | — | 0090-elements-2.js |
| isMathWord | 4701 | 1 | — | 0090-elements-2.js |
| mathResult | 4704 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4919 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4920 | 6 | — | 0090-elements-2.js |
| argName | 5006 | 8 | — | 0090-elements-2.js |
| argNames | 5014 | 1 | — | 0090-elements-2.js |
| kindText | 5015 | 7 | — | 0090-elements-2.js |
| localMessage | 5024 | 16 | — | 0090-elements-2.js |
| sayable | 5048 | 1 | — | 0090-elements-2.js |
| POLE | 5049 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5050 | 1 | — | 0090-elements-2.js |
| typedCall | 5052 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5056 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5067 | 1 | — | 0100-giac-1.js |
| casKind | 5071 | 4 | — | 0100-giac-1.js |
| lateReply | 5075 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5077 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5090 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5091 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5101 | 7 | — | 0100-giac-1.js |
| casHint | 5109 | 13 | — | 0100-giac-1.js |
| casLoad | 5125 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5129 | 9 | — | 0100-giac-1.js |
| casFailText | 5140 | 1 | — | 0100-giac-1.js |
| casPlain | 5147 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5148 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5153 | 6 | — | 0100-giac-1.js |
| casChecks | 5162 | 1 | — | 0100-giac-1.js |
| casSame | 5163 | 1 | — | 0100-giac-1.js |
| casClose | 5163 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5164 | 1 | — | 0100-giac-1.js |
| casCheck | 5164 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5171 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5201 | 21 | — | 0100-giac-1.js |
| casAngled | 5227 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5233 | 16 | — | 0100-giac-1.js |
| casSigned | 5252 | 9 | — | 0100-giac-1.js |
| casTry | 5262 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5410 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5433 | 65 | — | 0100-giac-1.js |
| whyNone | 5499 | 6 | — | 0100-giac-1.js |
| topArgs | 5506 | 10 | — | 0100-giac-1.js |
| orderNote | 5518 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5521 | 1 | — | 0100-giac-1.js |
| engineForm | 5522 | 1 | — | 0100-giac-1.js |
| exactAgain | 5533 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5544 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5582 | 15 | — | 0100-giac-1.js |
| quantityName | 5597 | 1 | — | 0100-giac-1.js |
| dimText | 5599 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5611 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5621 | 11 | — | 0100-giac-1.js |
| targetOf | 5633 | 19 | — | 0100-giac-1.js |
| dimSum | 5653 | 1 | — | 0100-giac-1.js |
| powersOf | 5654 | 1 | — | 0100-giac-1.js |
| sourceOf | 5656 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5675 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5676 | 1 | — | 0100-giac-1.js |
| otherKind | 5677 | 1 | — | 0100-giac-1.js |
| nearKind | 5680 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5738 | 25 | — | 0100-giac-1.js |
| showPreview | 5771 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5783 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5784 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5785 | 39 | — | 0100-giac-1.js |
| inchHint | 5827 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5841 | 1 | — | 0100-giac-1.js |
| symbolNote | 5844 | 21 | — | 0100-giac-1.js |
| inNote | 5866 | 4 | — | 0100-giac-1.js |
| inchNote | 5870 | 10 | — | 0100-giac-1.js |
| cutMessage | 5881 | 6 | — | 0100-giac-1.js |
| STARTING | 5888 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5903 | 1 | — | 0100-giac-1.js |
| fieldStep | 5904 | 1 | — | 0100-giac-1.js |
| later | 5905 | 1 | — | 0100-giac-1.js |
| waits | 5906 | 1 | — | 0100-giac-1.js |
| commit | 5927 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5946 | 5 | — | 0100-giac-1.js |
| unanswered | 5953 | 7 | — | 0100-giac-1.js |
| exactCame | 5963 | 3 | — | 0100-giac-1.js |
| commitWork | 5966 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6251 | 1 | — | 0100-giac-1.js |
| keptStale | 6252 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6256 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6260 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6271 | 11 | — | 0100-giac-1.js |
| keepLine | 6282 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6323 | 20 | — | 0100-giac-1.js |
| releaseKept | 6345 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6377 | 1 | — | 0100-giac-1.js |
| keptCut | 6384 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6435 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6460 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6493 | 16 | — | 0100-giac-1.js |
| definitionKept | 6511 | 23 | — | 0100-giac-1.js |
| definitionMade | 6534 | 11 | — | 0100-giac-1.js |
| setInput | 6545 | 12 | — | 0100-giac-1.js |
| hasAns | 6563 | 1 | — | 0110-giac-2.js |
| ansResolved | 6564 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6585 | 7 | — | 0110-giac-2.js |
| announce | 6617 | 7 | — | 0110-giac-2.js |
| formBoxes | 6650 | 1 | — | 0110-giac-2.js |
| cfRow | 6652 | 1 | — | 0110-giac-2.js |
| cfCol | 6653 | 1 | — | 0110-giac-2.js |
| cfOp | 6654 | 1 | — | 0110-giac-2.js |
| cfBig | 6655 | 1 | — | 0110-giac-2.js |
| cfT | 6656 | 1 | — | 0110-giac-2.js |
| cfLbl | 6657 | 1 | — | 0110-giac-2.js |
| textWidth | 6757 | 1 | — | 0110-giac-2.js |
| cfTeX | 6759 | 1 | — | 0110-giac-2.js |
| renderTeX | 6760 | 4 | — | 0110-giac-2.js |
| scanBox | 6768 | 11 | — | 0110-giac-2.js |
| boxText | 6780 | 5 | — | 0110-giac-2.js |
| asUnknown | 6788 | 5 | — | 0110-giac-2.js |
| formUnknown | 6796 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6798 | 9 | — | 0110-giac-2.js |
| formVar | 6808 | 5 | — | 0110-giac-2.js |
| formValue | 6813 | 10 | — | 0110-giac-2.js |
| eqNames | 6824 | 4 | — | 0110-giac-2.js |
| countEq | 6828 | 1 | — | 0110-giac-2.js |
| formProblems | 6830 | 36 | — | 0110-giac-2.js |
| formMissing | 6867 | 9 | — | 0110-giac-2.js |
| openForm | 6877 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7000 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7062 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7086 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7136 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7140 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7175 | 7 | — | 0110-giac-2.js |
| showCellPos | 7182 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7187 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7216 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7226 | 1 | — | 0110-giac-2.js |
| buildEquations | 7227 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7261 | 2 | — | 0110-giac-2.js |
| removeEquation | 7263 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7274 | 6 | — | 0110-giac-2.js |
| eqSide | 7281 | 5 | — | 0110-giac-2.js |
| solveExpr | 7286 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7300 | 4 | — | 0110-giac-2.js |
| closeForm | 7304 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7316 | 4 | — | 0110-giac-2.js |
| focusBox | 7323 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7332 | 11 | — | 0110-giac-2.js |
| formEnter | 7346 | 17 | — | 0110-giac-2.js |
| formChanged | 7363 | 68 | — | 0110-giac-2.js |
| revealResult | 7435 | 14 | — | 0110-giac-2.js |
| formInsert | 7450 | 17 | — | 0110-giac-2.js |
| formCalculate | 7467 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7500 | 8 | — | 0110-giac-2.js |
| formRestore | 7508 | 8 | — | 0110-giac-2.js |
| formRemember | 7517 | 19 | — | 0110-giac-2.js |
| keepDraft | 7539 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7544 | 5 | — | 0110-giac-2.js |
| formStep | 7550 | 14 | — | 0110-giac-2.js |
| formClear | 7564 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7575 | 23 | — | 0110-giac-2.js |
| matrixCells | 7599 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7609 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7622 | 8 | — | 0110-giac-2.js |
| tableIn | 7639 | 18 | — | 0110-giac-2.js |
| splitRow | 7657 | 1 | — | 0110-giac-2.js |
| pasteValue | 7673 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7681 | 10 | — | 0110-giac-2.js |
| pastedValues | 7692 | 7 | — | 0110-giac-2.js |
| pastedCells | 7700 | 8 | — | 0110-giac-2.js |
| pasteText | 7710 | 6 | — | 0110-giac-2.js |
| clipApi | 7719 | 1 | — | 0110-giac-2.js |
| clipShow | 7722 | 4 | — | 0110-giac-2.js |
| clipLook | 7726 | 8 | — | 0110-giac-2.js |
| clipPaste | 7734 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7747 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7816 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7825 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7854 | 27 | — | 0110-giac-2.js |
| parseBlock | 7882 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7896 | 21 | — | 0110-giac-2.js |
| formPaste | 7917 | 28 | — | 0110-giac-2.js |
| splitTop | 7947 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7958 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8001 | 9 | — | 0110-giac-2.js |
| hasX | 8016 | 1 | — | 0110-giac-2.js |
| r6 | 8017 | 1 | — | 0110-giac-2.js |
| eqVars | 8018 | 4 | — | 0110-giac-2.js |
| formGraphable | 8022 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8042 | 12 | — | 0110-giac-2.js |
| around | 8054 | 1 | — | 0110-giac-2.js |
| pairText | 8056 | 1 | — | 0110-giac-2.js |
| formGraph | 8057 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8141 | 11 | — | 0120-giac-3.js |
| plotSystem | 8153 | 15 | — | 0120-giac-3.js |
| matrixRows | 8179 | 15 | — | 0120-giac-3.js |
| graphRoute | 8194 | 39 | — | 0120-giac-3.js |
| graphOf | 8233 | 23 | — | 0120-giac-3.js |
| graphLabel | 8257 | 2 | — | 0120-giac-3.js |
| plottable | 8264 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8273 | 1 | — | 0120-giac-3.js |
| beforeClose | 8275 | 4 | — | 0120-giac-3.js |
| selectBox | 8281 | 17 | — | 0120-giac-3.js |
| firstPart | 8300 | 1 | — | 0120-giac-3.js |
| referenceParts | 8314 | 1 | — | 0120-giac-3.js |
| referenceText | 8315 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8316 | 1 | — | 0120-giac-3.js |
| lineRefs | 8318 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8319 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8346 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8368 | 1 | — | 0120-giac-3.js |
| asValue | 8371 | 1 | — | 0120-giac-3.js |
| refsPut | 8373 | 23 | — | 0120-giac-3.js |
| putAns | 8402 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8413 | 1 | — | 0120-giac-3.js |
| isOwnName | 8424 | 1 | — | 0120-giac-3.js |
| ansApart | 8425 | 1 | — | 0120-giac-3.js |
| ansFixed | 8426 | 12 | — | 0120-giac-3.js |
| ansNot | 8438 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8452 | 1 | — | 0120-giac-3.js |
| hasConstant | 8485 | 4 | — | 0120-giac-3.js |
| rowValue | 8490 | 9 | — | 0120-giac-3.js |
| wrapValue | 8504 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8507 | 7 | — | 0120-giac-3.js |
| roundHowText | 8515 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8521 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8527 | 1 | — | 0120-giac-3.js |
| sureZeros | 8532 | 6 | — | 0120-giac-3.js |
| endsOf | 8539 | 4 | — | 0120-giac-3.js |
| farFrom | 8544 | 8 | — | 0120-giac-3.js |
| halfUlp | 8553 | 1 | — | 0120-giac-3.js |
| keptValue | 8561 | 11 | — | 0120-giac-3.js |
| applyUnc | 8574 | 1 | — | 0120-giac-3.js |
| settlePM | 8579 | 1 | — | 0120-giac-3.js |
| settleUnc | 8584 | 24 | — | 0120-giac-3.js |
| pmRight | 8625 | 1 | — | 0120-giac-3.js |
| lossKind | 8626 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8641 | 1 | — | 0120-giac-3.js |
| lossFound | 8645 | 18 | — | 0120-giac-3.js |
| settleLoss | 8665 | 35 | — | 0120-giac-3.js |
| lossPreview | 8702 | 6 | — | 0120-giac-3.js |
| decParts | 8710 | 1 | — | 0120-giac-3.js |
| sigDigits | 8712 | 1 | — | 0120-giac-3.js |
| roundSig | 8714 | 1 | — | 0120-giac-3.js |
| decAgree | 8716 | 1 | — | 0120-giac-3.js |
| curPrecision | 8718 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8722 | 1 | — | 0120-giac-3.js |
| ansBack | 8738 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8755 | 1 | — | 0120-giac-3.js |
| bigGet | 8761 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8764 | 1 | — | 0120-giac-3.js |
| bigTried | 8765 | 1 | — | 0120-giac-3.js |
| hpGet | 8766 | 1 | — | 0120-giac-3.js |
| selUnc | 8770 | 5 | — | 0120-giac-3.js |
| lineUsable | 8776 | 1 | — | 0120-giac-3.js |
| refApprox | 8778 | 7 | — | 0120-giac-3.js |
| refineRefs | 8789 | 36 | — | 0120-giac-3.js |
| askExact | 8835 | 8 | — | 0120-giac-3.js |
| askValue | 8843 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8859 | 23 | — | 0120-giac-3.js |
| knowSure | 8884 | 26 | — | 0120-giac-3.js |
| sureRefs | 8911 | 6 | — | 0120-giac-3.js |
| lineAgain | 8922 | 1 | — | 0120-giac-3.js |
| ungrouped | 8923 | 1 | — | 0120-giac-3.js |
| bigExact | 8924 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8965 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8977 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8983 | 4 | — | 0120-giac-3.js |
| insertResult | 8988 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 9027 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9036 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9038 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9044 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9045 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9053 | 1 | — | 0120-giac-3.js |
| renderHistory | 9061 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9100 | 6 | — | 0120-giac-3.js |
| drawOlder | 9106 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9124 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9128 | 12 | — | 0120-giac-3.js |
| historyItem | 9141 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9204 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9230 | 16 | — | 0120-giac-3.js |
| oneItems | 9253 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9254 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9255 | 11 | — | 0120-giac-3.js |
| oneLines | 9266 | 14 | — | 0120-giac-3.js |
| edgeFade | 9282 | 6 | — | 0120-giac-3.js |
| fadeSel | 9292 | 1 | — | 0120-giac-3.js |
| fadesIn | 9293 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9306 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9319 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9350 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9402 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9403 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9411 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9446 | 1 | — | 0120-giac-3.js |
| historyMenu | 9447 | 93 | — | 0120-giac-3.js |
| functionOfX | 9542 | 8 | — | 0120-giac-3.js |
| outerParens | 9551 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9566 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9625 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9635 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9647 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9662 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9667 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9680 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9682 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9695 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9698 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9719 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9725 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9726 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9733 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9763 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9764 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9768 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9786 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9904 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9952 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10143 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10205 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10240 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10261 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11375 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11389 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11392 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11398 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11399 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11416 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11420 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11421 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11433 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11443 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11505 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11545 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11678 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11720 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11727 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11728 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11740 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11741 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11742 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11743 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11749 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11775 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11789 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11796 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11812 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11881 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11923 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11932 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11941 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11950 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11960 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11976 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11984 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11990 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12006 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 12011 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12023 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12024 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12026 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12029 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12035 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12048 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12049 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12051 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12058 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12079 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12090 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12101 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12122 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12132 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12142 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12149 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12157 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12158 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12207 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12211 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12221 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12270 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12288 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12289 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12290 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12291 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12294 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12299 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12306 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12309 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12322 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12324 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12335 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12343 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12371 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12373 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12387 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12403 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12437 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12451 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12458 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12459 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12471 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12476 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12638 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12648 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12666 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12675 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12696 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12702 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12723 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12729 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12739 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12754 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12787 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12792 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12831 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12861 | 4 | — | 0150-a-line-of-the.js |
| layers | 12865 | 17 | — | 0150-a-line-of-the.js |
| panel | 12884 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12929 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13004 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13035 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13052 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13103 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13133 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13160 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13165 | 14 | — | 0160-examples.js |
| runStarter | 13179 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13189 | 1 | — | 0160-examples.js |
| useExample | 13331 | 4 | — | 0160-examples.js |
| openExamples | 13335 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13371 | 8 | — | 0170-catalogs.js |
| readCatalog | 13386 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13452 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13460 | 7 | — | 0170-catalogs.js |
| catName | 13508 | 1 | — | 0170-catalogs.js |
| openCatalog | 13678 | 67 | — | 0170-catalogs.js |
| localName | 13750 | 8 | — | 0170-catalogs.js |
| catalogRow | 13758 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13798 | 6 | — | 0170-catalogs.js |
| argSep | 13806 | 1 | — | 0170-catalogs.js |
| syntaxText | 13807 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13818 | 4 | — | 0170-catalogs.js |
| useItem | 13822 | 5 | — | 0170-catalogs.js |
| unitText | 13865 | 5 | — | 0170-catalogs.js |
| loadSugData | 13870 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13877 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13905 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13921 | 15 | — | 0170-catalogs.js |
| unitsIn | 13938 | 14 | — | 0170-catalogs.js |
| unitNote | 13952 | 1 | — | 0170-catalogs.js |
| conversionChips | 13992 | 13 | — | 0170-catalogs.js |
| nameChips | 14007 | 40 | — | 0170-catalogs.js |
| unitCategory | 14048 | 4 | — | 0170-catalogs.js |
| showSuggest | 14052 | 11 | — | 0170-catalogs.js |
| applySuggest | 14064 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14091 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14133 | 62 | — | 0170-catalogs.js |
| argContext | 14201 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14219 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14256 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14288 | 1 | — | 0180-plot.js |
| topParts | 14290 | 12 | — | 0180-plot.js |
| topEquals | 14303 | 9 | — | 0180-plot.js |
| polarText | 14313 | 1 | — | 0180-plot.js |
| lineItems | 14315 | 28 | — | 0180-plot.js |
| equal2dKey | 14347 | 1 | — | 0180-plot.js |
| equal2dFor | 14348 | 9 | — | 0180-plot.js |
| plotItems | 14357 | 7 | — | 0180-plot.js |
| itemDefines | 14367 | 1 | — | 0180-plot.js |
| boxKind | 14382 | 1 | — | 0180-plot.js |
| tRange | 14384 | 1 | — | 0180-plot.js |
| sampleCurve | 14386 | 28 | — | 0180-plot.js |
| marchCells | 14416 | 48 | — | 0180-plot.js |
| gridAxis | 14464 | 1 | — | 0180-plot.js |
| computeImplicit | 14466 | 50 | — | 0180-plot.js |
| implicitWindow | 14517 | 8 | — | 0180-plot.js |
| shownExpr | 14528 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14540 | 1 | — | 0190-sliders.js |
| fkLetters | 14543 | 4 | — | 0190-sliders.js |
| sliderLetters | 14547 | 10 | — | 0190-sliders.js |
| withSliders | 14558 | 4 | — | 0190-sliders.js |
| sliderOf | 14565 | 9 | — | 0190-sliders.js |
| sliderSet | 14574 | 5 | — | 0190-sliders.js |
| sliderValues | 14579 | 5 | — | 0190-sliders.js |
| sliderShown | 14584 | 1 | — | 0190-sliders.js |
| sliderBox | 14587 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14715 | 22 | — | 0190-sliders.js |
| sliderGif | 14739 | 39 | — | 0190-sliders.js |
| frameWithBand | 14779 | 12 | — | 0190-sliders.js |
| closedCurve | 14793 | 6 | — | 0190-sliders.js |
| selfCrossings | 14805 | 35 | — | 0190-sliders.js |
| crossesItself | 14840 | 40 | — | 0190-sliders.js |
| polarCover | 14889 | 42 | — | 0190-sliders.js |
| overlapShare | 14931 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14971 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15002 | 1 | — | 0190-sliders.js |
| curveValue | 15003 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15024 | 23 | — | 0190-sliders.js |
| computeCurves | 15047 | 12 | — | 0190-sliders.js |
| curvesBox | 15060 | 8 | — | 0190-sliders.js |
| drawCurves | 15068 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15088 | 10 | — | 0190-sliders.js |
| openPlot | 15098 | 213 | — | 0190-sliders.js |
| openPlotWith | 15319 | 30 | — | 0190-sliders.js |
| askEngine | 15354 | 4 | — | 0190-sliders.js |
| askNumber | 15363 | 4 | — | 0190-sliders.js |
| askText | 15369 | 1 | — | 0190-sliders.js |
| withoutC | 15373 | 8 | — | 0190-sliders.js |
| applyPending | 15382 | 45 | — | 0190-sliders.js |
| compute | 15427 | 98 | — | 0190-sliders.js |
| autoView | 15525 | 50 | — | 0190-sliders.js |
| ctlRoom | 15576 | 4 | — | 0190-sliders.js |
| withoutRoom | 15581 | 5 | — | 0190-sliders.js |
| gifRoom | 15587 | 5 | — | 0190-sliders.js |
| niceStep | 15592 | 6 | — | 0190-sliders.js |
| fmt | 15599 | 7 | — | 0190-sliders.js |
| gridValues | 15608 | 8 | — | 0190-sliders.js |
| viewOk | 15617 | 4 | — | 0190-sliders.js |
| draw | 15621 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15732 | 27 | — | 0190-sliders.js |
| shortValue | 15761 | 10 | — | 0190-sliders.js |
| zoom | 15771 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15802 | 134 | — | 0190-sliders.js |
| showPoint | 15936 | 22 | — | 0190-sliders.js |
| setItems | 15959 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15991 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16039 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16040 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16045 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16064 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16068 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16069 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16084 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16113 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16127 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16152 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16214 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16219 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16220 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16222 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16226 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16238 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16252 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16258 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16267 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16293 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16311 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16335 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16347 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16356 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16359 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16361 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16369 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16389 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16412 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16420 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16422 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16436 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16462 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16464 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16470 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16492 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16494 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16514 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16537 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16543 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16550 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16572 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16603 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16609 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16619 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16651 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16671 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16673 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16683 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16701 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16709 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16716 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16733 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16745 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16758 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16760 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16765 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16771 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16772 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16774 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16775 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16782 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16792 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16800 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16852 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16873 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16878 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16886 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16901 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16933 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17002 | 65 | — | 0230-area.js |
| syncAreaBox | 17068 | 8 | — | 0230-area.js |
| setAreaOpen | 17078 | 11 | — | 0230-area.js |
| revToggled | 17091 | 11 | — | 0230-area.js |
| revFailed | 17110 | 6 | — | 0230-area.js |
| revLit | 17116 | 1 | — | 0230-area.js |
| revTo3d | 17117 | 25 | — | 0230-area.js |
| revHint | 17144 | 13 | — | 0230-area.js |
| revReady | 17159 | 7 | — | 0230-area.js |
| buildShapes | 17170 | 27 | — | 0230-area.js |
| buildShapes2d | 17197 | 1 | — | 0230-area.js |
| drawShape2d | 17200 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17212 | 23 | — | 0230-area.js |
| areaG | 17235 | 1 | — | 0230-area.js |
| areaTyped | 17239 | 1 | — | 0230-area.js |
| areaPairChanged | 17240 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17312 | 16 | — | 0230-area.js |
| findCrossings | 17332 | 44 | — | 0230-area.js |
| crossingsOver | 17379 | 12 | — | 0230-area.js |
| short | 17392 | 1 | — | 0230-area.js |
| splitRoots | 17394 | 8 | — | 0230-area.js |
| computeArea | 17405 | 12 | — | 0230-area.js |
| areaNotDrawn | 17418 | 10 | — | 0230-area.js |
| areaKey | 17429 | 4 | — | 0230-area.js |
| showAreaMode | 17433 | 7 | — | 0230-area.js |
| setAreaMode | 17440 | 11 | — | 0230-area.js |
| revealArea | 17452 | 9 | — | 0230-area.js |
| computeAreaOnly | 17462 | 95 | — | 0230-area.js |
| seriesY | 17559 | 11 | — | 0230-area.js |
| drawArea | 17570 | 88 | — | 0230-area.js |
| fmtK | 17659 | 5 | — | 0230-area.js |
| revState | 17665 | 4 | — | 0230-area.js |
| revUndoable | 17669 | 12 | — | 0230-area.js |
| revRestore | 17681 | 7 | — | 0230-area.js |
| revOpen | 17689 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17708 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17709 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17711 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17716 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17728 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17731 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17744 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17759 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17808 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17815 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17822 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17833 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17856 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17877 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17891 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17901 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17905 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17960 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17962 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18108 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18135 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18226 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18372 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18404 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18417 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18433 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18434 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18436 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18448 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18461 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18468 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18472 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18483 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18689 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18706 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18872 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18890 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18893 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18917 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18937 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18944 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18969 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18982 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19048 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19161 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19196 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19209 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19239 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19261 | 1 | — | 0260-volume.js |
| shapeTo3d | 19263 | 7 | — | 0260-volume.js |
| buildVolume3d | 19270 | 146 | — | 0260-volume.js |
| volumeAuto | 19418 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19430 | 7 | — | 0260-volume.js |
| drawSphere | 19439 | 26 | — | 0260-volume.js |
| clearVolume | 19466 | 8 | — | 0260-volume.js |
| setVolumeShade | 19476 | 15 | — | 0260-volume.js |
| solidNow | 19499 | 7 | — | 0260-volume.js |
| showSolidValues | 19506 | 17 | — | 0260-volume.js |
| solidRefresh | 19524 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19529 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19536 | 30 | — | 0260-volume.js |
| volumeSetup | 19567 | 10 | — | 0260-volume.js |
| realRegion | 19587 | 10 | — | 0260-volume.js |
| findRealRegion | 19597 | 58 | — | 0260-volume.js |
| signChanges | 19656 | 9 | — | 0260-volume.js |
| polar | 19665 | 1 | — | 0260-volume.js |
| regionExpr | 19668 | 6 | — | 0260-volume.js |
| regionNumeric | 19676 | 10 | — | 0260-volume.js |
| regionDigits | 19687 | 1 | — | 0260-volume.js |
| regionExact | 19693 | 1 | — | 0260-volume.js |
| regionIntegral | 19696 | 8 | — | 0260-volume.js |
| aboutValue | 19705 | 1 | — | 0260-volume.js |
| computeVolume | 19708 | 32 | — | 0260-volume.js |
| encOffer | 19743 | 9 | — | 0260-volume.js |
| computeSurface | 19754 | 71 | — | 0260-volume.js |
| encD | 19848 | 1 | — | 0260-volume.js |
| encGrid | 19850 | 5 | — | 0260-volume.js |
| encParts | 19856 | 22 | — | 0260-volume.js |
| encEdge | 19880 | 14 | — | 0260-volume.js |
| nearSimples | 19895 | 12 | — | 0260-volume.js |
| nearSimple | 19907 | 1 | — | 0260-volume.js |
| shiftSq | 19909 | 1 | — | 0260-volume.js |
| encValues | 19911 | 1 | — | 0260-volume.js |
| encRound | 19913 | 39 | — | 0260-volume.js |
| encRect | 19954 | 33 | — | 0260-volume.js |
| encSum | 19989 | 28 | — | 0260-volume.js |
| encNumeric | 20019 | 6 | — | 0260-volume.js |
| encText | 20026 | 12 | — | 0260-volume.js |
| encExpr | 20040 | 13 | — | 0260-volume.js |
| encIntegral | 20055 | 20 | — | 0260-volume.js |
| encRegion | 20078 | 34 | — | 0260-volume.js |
| computeEnclosed | 20113 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20203 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20204 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20217 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20229 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20250 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20252 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20352 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20425 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20442 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20442 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20444 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20452 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20467 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20475 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20481 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20516 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20526 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20538 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20622 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20628 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20637 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20716 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20718 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20727 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20752 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20783 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20849 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20869 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20882 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20893 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20894 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20900 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20958 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20959 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20959 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20960 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20961 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20962 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20963 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21000 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21014 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21015 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21021 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21045 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21054 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21089 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21096 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21099 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21106 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21124 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21131 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21159 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21165 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21166 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21356 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21369 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21419 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21427 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21443 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21477 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21495 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21496 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21503 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21509 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21521 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21526 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21541 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21560 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21581 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21631 | 10 | — | 0290-3d-plot-1.js |
| labText | 21642 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21645 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21646 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21657 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21672 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21677 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21696 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21711 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21740 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21742 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21744 | 1 | — | 0290-3d-plot-1.js |
| digits | 21746 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21756 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21760 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21767 | 29 | — | 0290-3d-plot-1.js |
| digText | 21797 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21806 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21808 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21810 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21814 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21826 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21906 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21915 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21931 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21938 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22111 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22138 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22167 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22188 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22200 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22213 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22226 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22284 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22287 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22316 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22394 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22425 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22466 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22511 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22518 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22524 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22533 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22538 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22544 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22545 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22546 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22550 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22551 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22552 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22560 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22612 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22636 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22693 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22723 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22756 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22780 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22787 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22846 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22853 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23064 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23083 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23126 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23129 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23130 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23132 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23136 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23142 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23257 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23306 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23326 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23461 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23474 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23531 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23652 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23817 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23860 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24061 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24082 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24084 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24095 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24114 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24145 | 1 | — | 0310-3d-plot-3.js |
| pp | 24147 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24150 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24157 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24167 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24174 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24212 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24252 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24260 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24267 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24297 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24299 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24306 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24323 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24337 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24412 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24527 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24597 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24626 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24679 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24704 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24763 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24775 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25027 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25031 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25818 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25831 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25852 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25883 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26103 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26104 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26106 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26115 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26116 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26118 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26121 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26122 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26128 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26139 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26140 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26153 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26186 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26200 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26220 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26243 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26267 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26287 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26304 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26309 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26315 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26329 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26330 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26347 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26373 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26387 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26411 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26424 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26451 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26995 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27001 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27005 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27006 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27007 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27013 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27032 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27090 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27094 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27100 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27108 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27121 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27326 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27383 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27386 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27389 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27390 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27391 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27417 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27424 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27436 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27445 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27465 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27488 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27494 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27498 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27517 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27555 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27599 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27633 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27635 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27636 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27642 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27644 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27656 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27669 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27681 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27692 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27711 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27724 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27746 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27753 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27765 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27770 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27815 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27843 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27858 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27906 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28154 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28179 | 14 | — | 0380-user-definitions.js |
| noteNames | 28194 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28213 | 8 | — | 0380-user-definitions.js |
| noArgument | 28222 | 1 | — | 0380-user-definitions.js |
| savedForm | 28224 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28229 | 30 | — | 0380-user-definitions.js |
| renameDef | 28263 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28274 | 5 | — | 0380-user-definitions.js |
| defsNow | 28312 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28318 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28334 | 1 | — | 0380-user-definitions.js |
| openDefs | 28335 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28490 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28498 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28517 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28545 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28555 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28556 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28565 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28576 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28586 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28630 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28651 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28663 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28676 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28689 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28690 | 28 | — | 0400-history-search-selection.js |
| selKey | 28723 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28724 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28748 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28773 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28781 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28810 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28817 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28831 | 15 | — | 0400-history-search-selection.js |
| selMore | 28846 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28919 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28924 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28936 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28937 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28953 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28962 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28992 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29006 | 7 | — | 0410-memory-keys.js |
| showMemory | 29013 | 12 | — | 0410-memory-keys.js |
| memOp | 29031 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29051 | 1 | — | 0410-memory-keys.js |
| memRecall | 29060 | 3 | — | 0410-memory-keys.js |
| memAdd | 29065 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29135 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29150 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29167 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29172 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29189 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29199 | 5 | — | 0420-what-is-new.js |
| CARDS | 29206 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29214 | 5 | — | 0420-what-is-new.js |
| closeNews | 29221 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29222 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29266 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29289 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29290 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29293 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29304 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29306 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29334 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29340 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29348 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29353 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29362 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29412 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29414 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29430 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29440 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29450 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29458 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29460 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29481 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29503 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29521 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29530 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29547 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29550 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29556 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29565 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29575 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29586 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29611 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29615 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29622 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29643 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29644 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29658 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29664 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29670 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29685 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29789 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29796 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29824 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29830 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29839 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29846 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29853 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29859 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29864 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29869 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29870 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29871 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29880 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29885 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29896 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29903 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29927 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29930 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29947 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29978 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29988 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29993 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29996 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29999 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30003 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30014 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30033 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30255 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30272 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30274 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30282 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30286 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30293 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30302 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30309 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30316 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30339 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30340 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30344 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30356 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30370 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30432 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30465 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30552 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30569 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30574 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30580 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30618 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30620 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30622 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30625 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30632 | 1 | — | 0440-everyday-calculations.js |
| grown | 30635 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30637 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30717 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30719 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30759 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30766 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30768 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30769 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30771 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30771 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30773 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30775 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30778 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30782 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30782 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30784 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30785 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30786 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30788 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30790 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30803 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30807 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30808 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30812 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30871 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30881 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30891 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30989 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31063 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31112 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31189 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31233 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31243 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31303 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31310 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31312 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31332 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31333 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31334 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31336 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31339 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31340 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31386 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31401 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31405 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31411 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31417 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31464 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31480 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31482 | 5 | — | 0460-statistics-1.js |
| statNum | 31488 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31503 | 5 | — | 0460-statistics-1.js |
| statVal | 31512 | 4 | — | 0460-statistics-1.js |
| statPlain | 31524 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31535 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31547 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31559 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31572 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31579 | 4 | — | 0460-statistics-1.js |
| statMedian | 31589 | 1 | — | 0460-statistics-1.js |
| statSum | 31593 | 5 | — | 0460-statistics-1.js |
| statOne | 31599 | 17 | — | 0460-statistics-1.js |
| allSame | 31619 | 1 | — | 0460-statistics-1.js |
| statLine | 31622 | 17 | — | 0460-statistics-1.js |
| statR2 | 31641 | 10 | — | 0460-statistics-1.js |
| statModels | 31652 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31769 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31783 | 1 | — | 0460-statistics-1.js |
| notePut | 31784 | 1 | — | 0460-statistics-1.js |
| noteSum | 31785 | 1 | — | 0460-statistics-1.js |
| cellPut | 31788 | 1 | — | 0460-statistics-1.js |
| cellSum | 31789 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31790 | 21 | — | 0460-statistics-1.js |
| slipKey | 31839 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31841 | 155 | — | 0460-statistics-1.js |
| importDecode | 32013 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32031 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32052 | 7 | — | 0460-statistics-1.js |
| importParse | 32060 | 33 | — | 0460-statistics-1.js |
| importFailText | 32093 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32107 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32122 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32198 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32222 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32228 | 2 | — | 0460-statistics-1.js |
| noteWord | 32232 | 1 | — | 0460-statistics-1.js |
| noteUses | 32234 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32248 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32938 | 9 | — | 0470-statistics-2.js |
| DISTS | 32948 | 7 | — | 0470-statistics-2.js |
| distCheck | 32957 | 7 | — | 0470-statistics-2.js |
| distPdf | 32965 | 14 | — | 0470-statistics-2.js |
| distMoments | 33000 | 7 | — | 0470-statistics-2.js |
| distRange | 33007 | 8 | — | 0470-statistics-2.js |
| distExpr | 33021 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33036 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33056 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33099 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33127 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33143 | 8 | — | 0470-statistics-2.js |
| tickNum | 33151 | 1 | — | 0470-statistics-2.js |
| binStep | 33155 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33166 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33168 | 1 | — | 0470-statistics-2.js |
| statsNow | 33174 | 1 | — | 0470-statistics-2.js |
| statsWith | 33181 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33193 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33216 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33230 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33984 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33990 | 5 | — | 0470-statistics-2.js |
| unitKind | 34008 | 1 | — | 0470-statistics-2.js |
| convUnits | 34011 | 1 | — | 0470-statistics-2.js |
| unitShort | 34013 | 1 | — | 0470-statistics-2.js |
| unitName | 34015 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34017 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34018 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34020 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34022 | 4 | — | 0470-statistics-2.js |
| plainText | 34032 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34034 | 6 | — | 0470-statistics-2.js |
| currencySign | 34041 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34048 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34054 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34056 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34059 | 1 | — | 0470-statistics-2.js |
| unitParts | 34061 | 13 | — | 0470-statistics-2.js |
| unitWords | 34075 | 1 | — | 0470-statistics-2.js |
| unitFind | 34077 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34099 | 33 | — | 0470-statistics-2.js |
| openConverter | 34134 | 5 | — | 0470-statistics-2.js |
| convertPane | 34146 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34153 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34615 | 6 | — | 0480-tools-1.js |
| toolTexts | 34626 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34639 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34648 | 4 | — | 0480-tools-1.js |
| toolMoment | 34657 | 1 | — | 0480-tools-1.js |
| toolCopy | 34658 | 1 | — | 0480-tools-1.js |
| toolKeep | 34659 | 1 | — | 0480-tools-1.js |
| toolMemo | 34661 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34662 | 1 | — | 0480-tools-1.js |
| itApi | 34663 | 8 | — | 0480-tools-1.js |
| loadCAD | 34672 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34678 | 4 | — | 0480-tools-1.js |
| cadApi | 34682 | 12 | — | 0480-tools-1.js |
| openCAD | 34694 | 4 | — | 0480-tools-1.js |
| pickCad | 34700 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34725 | 8 | — | 0480-tools-1.js |
| cadArrived | 34733 | 26 | — | 0480-tools-1.js |
| loadAR | 34760 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34763 | 4 | — | 0480-tools-1.js |
| arApi | 34769 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34776 | 3 | — | 0480-tools-1.js |
| loadTech | 34782 | 4 | — | 0480-tools-1.js |
| jsonOf | 34786 | 1 | — | 0480-tools-1.js |
| techApi | 34787 | 23 | — | 0480-tools-1.js |
| openTech | 34810 | 3 | — | 0480-tools-1.js |
| openToolLine | 34814 | 1 | — | 0480-tools-1.js |
| itKindOf | 34819 | 17 | — | 0480-tools-1.js |
| itWork | 34836 | 4 | — | 0480-tools-1.js |
| itPreview | 34841 | 8 | — | 0480-tools-1.js |
| itCommit | 34850 | 13 | — | 0480-tools-1.js |
| updateItBand | 34866 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34882 | 3 | — | 0480-tools-1.js |
| useTool | 34885 | 12 | — | 0480-tools-1.js |
| toolRow | 34897 | 5 | — | 0480-tools-1.js |
| openTools | 34903 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34971 | 2 | — | 0480-tools-1.js |
| PV | 34974 | 23 | — | 0480-tools-1.js |
| PHYS | 34999 | 146 | — | 0480-tools-1.js |
| typedSig | 35147 | 8 | — | 0480-tools-1.js |
| sigRound | 35159 | 17 | — | 0480-tools-1.js |
| unitShow | 35177 | 1 | — | 0480-tools-1.js |
| supNum | 35178 | 1 | — | 0480-tools-1.js |
| unitDim | 35181 | 8 | — | 0480-tools-1.js |
| closedExpr | 35192 | 1 | — | 0480-tools-1.js |
| physValue | 35193 | 16 | — | 0480-tools-1.js |
| physParse | 35210 | 6 | — | 0480-tools-1.js |
| physAsk | 35229 | 1 | — | 0480-tools-1.js |
| physGate | 35231 | 21 | — | 0480-tools-1.js |
| physSolve | 35252 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35304 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35501 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35502 | 1 | — | 0480-tools-1.js |
| prRng | 35505 | 5 | — | 0480-tools-1.js |
| prGcd | 35510 | 1 | — | 0480-tools-1.js |
| prQ | 35511 | 1 | — | 0480-tools-1.js |
| prQtext | 35512 | 1 | — | 0480-tools-1.js |
| prPoly | 35515 | 9 | — | 0480-tools-1.js |
| prMake | 35525 | 75 | — | 0480-tools-1.js |
| prSteps | 35601 | 1 | — | 0480-tools-1.js |
| prAsk | 35602 | 6 | — | 0480-tools-1.js |
| prAnswer | 35609 | 8 | — | 0480-tools-1.js |
| prParts | 35618 | 7 | — | 0480-tools-1.js |
| prJudge | 35626 | 23 | — | 0480-tools-1.js |
| prHint | 35650 | 11 | — | 0480-tools-1.js |
| prRedo | 35661 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35662 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35663 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35667 | 2 | — | 0480-tools-1.js |
| prIsIT | 35669 | 1 | — | 0480-tools-1.js |
| prSub | 35670 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35671 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35672 | 76 | — | 0480-tools-1.js |
| prAskIT | 35748 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35774 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35786 | 18 | — | 0480-tools-1.js |
| prHintIT | 35805 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35833 | 32 | — | 0480-tools-1.js |
| itGoName | 35981 | 6 | — | 0490-tools-2.js |
| itGo | 35987 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35992 | 23 | — | 0490-tools-2.js |
| openITIndex | 36015 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36029 | 13 | — | 0490-tools-2.js |
| prPrint | 36042 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36052 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36162 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36246 | 1 | — | 0490-tools-2.js |
| cardOf | 36255 | 1 | — | 0490-tools-2.js |
| levelName | 36256 | 1 | — | 0490-tools-2.js |
| openLearn | 36257 | 31 | — | 0490-tools-2.js |
| cardGraph | 36289 | 37 | — | 0490-tools-2.js |
| cardExample | 36330 | 18 | — | 0490-tools-2.js |
| cardSection | 36348 | 1 | — | 0490-tools-2.js |
| symLearned | 36365 | 1 | — | 0490-tools-2.js |
| symDictInto | 36366 | 25 | — | 0490-tools-2.js |
| symExample | 36395 | 7 | — | 0490-tools-2.js |
| symSlider | 36403 | 28 | — | 0490-tools-2.js |
| openSymCard | 36432 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36459 | 33 | — | 0490-tools-2.js |
| openCard | 36493 | 35 | — | 0490-tools-2.js |
| autoArgs | 36529 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36530 | 27 | — | 0490-tools-2.js |
| keyWhere | 36561 | 8 | — | 0490-tools-2.js |
| howShown | 36569 | 1 | — | 0490-tools-2.js |
| howGo | 36570 | 1 | — | 0490-tools-2.js |
| howRow | 36571 | 9 | — | 0490-tools-2.js |
| cardForLine | 36581 | 24 | — | 0490-tools-2.js |
| cardKeys | 36606 | 1 | — | 0490-tools-2.js |
| cardHow | 36611 | 7 | — | 0490-tools-2.js |
| lsE | 36619 | 1 | — | 0490-tools-2.js |
| lsS | 36620 | 1 | — | 0490-tools-2.js |
| ownText | 36622 | 1 | — | 0490-tools-2.js |
| lessonFill | 36633 | 10 | — | 0490-tools-2.js |
| prHow | 36645 | 1 | — | 0490-tools-2.js |
| unitSheet | 36648 | 10 | — | 0490-tools-2.js |
| newestLine | 36661 | 1 | — | 0490-tools-2.js |
| openToolId | 36662 | 1 | — | 0490-tools-2.js |
| open3dTry | 36664 | 7 | — | 0490-tools-2.js |
| needLine | 36671 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36672 | 36 | — | 0490-tools-2.js |
| openAppCard | 36708 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36727 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36732 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36740 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36752 | 8 | — | 0500-lists.js |
| openLists | 36760 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36784 | 2 | — | 0510-result-actions.js |
| copyActs | 36786 | 1 | — | 0510-result-actions.js |
| valueSheet | 36787 | 6 | — | 0510-result-actions.js |
| resultSheet | 36801 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36814 | 7 | — | 0510-result-actions.js |
| keepResult | 36829 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36839 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37015 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37223 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37265 | 1 | — | 0520-settings.js |
| updateChips | 37266 | 12 | — | 0520-settings.js |
| fitBar | 37286 | 6 | — | 0520-settings.js |
| fitEntry | 37311 | 28 | — | 0520-settings.js |
| fieldInSight | 37341 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37351 | 10 | — | 0520-settings.js |
| precisionOther | 37362 | 6 | — | 0520-settings.js |
| cycle | 37368 | 7 | — | 0520-settings.js |
| quickNow | 37379 | 1 | — | 0520-settings.js |
| quickSheet | 37380 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37402 | 6 | — | 0520-settings.js |
| saveSettings | 37413 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37431 | 5 | — | 0530-about.js |
| shareApp | 37437 | 6 | — | 0530-about.js |
| sendFeedback | 37445 | 9 | — | 0530-about.js |
| openAbout | 37454 | 53 | — | 0530-about.js |
| loadLicenses | 37508 | 10 | — | 0530-about.js |
| openLicenses | 37518 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37547 | 1 | — | 0540-pro.js |
| proPrompt | 37553 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37590 | 5 | — | 0540-pro.js |
| openTerms | 37598 | 1 | — | 0540-pro.js |
| cautionLine | 37604 | 4 | — | 0540-pro.js |
| joinSentences | 37609 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37614 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37626 | 1 | — | 0540-pro.js |
| PRO_LINE | 37628 | 24 | — | 0540-pro.js |
| PRO_INFO | 37653 | 32 | — | 0540-pro.js |
| proFeatures | 37689 | 7 | — | 0540-pro.js |
| proIco | 37719 | 6 | — | 0540-pro.js |
| freeFeatures | 37726 | 6 | — | 0540-pro.js |
| openPro | 37732 | 7 | — | 0540-pro.js |
| proStrip | 37743 | 18 | — | 0540-pro.js |
| fillPro | 37761 | 78 | — | 0540-pro.js |
| buyPro | 37839 | 4 | — | 0540-pro.js |
| restorePro | 37843 | 5 | — | 0540-pro.js |
| proChanged | 37849 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37865 | 30 | — | 0550-export.js |
| plainNumber | 37900 | 4 | — | 0550-export.js |
| clearHistImport | 37912 | 4 | histImport | 0550-export.js |
| importHistory | 37916 | 6 | histImport | 0550-export.js |
| csvContext | 37937 | 6 | — | 0550-export.js |
| readContext | 37943 | 13 | — | 0550-export.js |
| mapSnapshot | 37956 | 1 | — | 0550-export.js |
| fitFormOk | 37961 | 1 | — | 0550-export.js |
| histArith | 37962 | 1 | — | 0550-export.js |
| histValueOk | 37963 | 1 | — | 0550-export.js |
| saysExact | 37966 | 1 | — | 0550-export.js |
| keptValueOk | 37967 | 1 | — | 0550-export.js |
| histDec | 37975 | 1 | — | 0550-export.js |
| histKindCell | 37983 | 1 | — | 0550-export.js |
| histValueCell | 37991 | 1 | — | 0550-export.js |
| histSolFits | 37994 | 9 | — | 0550-export.js |
| histValueFits | 38006 | 21 | — | 0550-export.js |
| histToolFromFile | 38031 | 15 | — | 0550-export.js |
| exprForm | 38050 | 1 | — | 0550-export.js |
| histKeyExpr | 38051 | 1 | — | 0550-export.js |
| histFromComma | 38053 | 7 | — | 0550-export.js |
| histFromFile | 38064 | 6 | — | 0550-export.js |
| histExprFromFile | 38073 | 4 | — | 0550-export.js |
| histMinute | 38079 | 1 | — | 0550-export.js |
| histFileSame | 38092 | 23 | — | 0550-export.js |
| histAnswerKey | 38118 | 6 | — | 0550-export.js |
| histSameLine | 38127 | 2 | — | 0550-export.js |
| renumberRead | 38133 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38148 | 6 | — | 0550-export.js |
| parseHistoryFile | 38155 | 98 | — | 0550-export.js |
| histCsvKey | 38278 | 1 | — | 0550-export.js |
| readHistoryFile | 38287 | 85 | histPinned | 0550-export.js |
| historyFileText | 38376 | 1 | — | 0550-export.js |
| exportHistory | 38379 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38403 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38408 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38416 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38426 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38432 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38441 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38459 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38489 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38512 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38524 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38535 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38573 | 7 | — | 0570-back-pause.js |
| resetKeys | 38584 | 5 | — | 0570-back-pause.js |
| resetSheet | 38589 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38614 | 12 | — | 0570-back-pause.js |
| undoReady | 38628 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38632 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38634 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38637 | 7 | — | 0570-back-pause.js |
| resetAll | 38644 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38674 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38683 | 23 | — | 0570-back-pause.js |
| defsOf | 38706 | 1 | — | 0570-back-pause.js |
| namesGone | 38708 | 10 | — | 0570-back-pause.js |
| putBackLater | 38721 | 7 | — | 0570-back-pause.js |
| lostSheet | 38730 | 10 | — | 0570-back-pause.js |
| resetUndo | 38740 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38801 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38810 | 4 | — | 0570-back-pause.js |
| plainObj | 38814 | 1 | — | 0570-back-pause.js |
| keptInner | 38816 | 1 | — | 0570-back-pause.js |
| nameOk | 38818 | 1 | — | 0570-back-pause.js |
| textOk | 38819 | 1 | — | 0570-back-pause.js |
| defVarOk | 38820 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38821 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38824 | 2 | — | 0570-back-pause.js |
| backupValue | 38827 | 57 | — | 0570-back-pause.js |
| backupCheck | 38887 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38936 | 4 | — | 0570-back-pause.js |
| utf8Size | 38961 | 10 | — | 0570-back-pause.js |
| megabytes | 38971 | 1 | — | 0570-back-pause.js |
| groupedInt | 38972 | 1 | — | 0570-back-pause.js |
| backupOver | 38974 | 35 | — | 0570-back-pause.js |
| backupData | 39010 | 24 | — | 0570-back-pause.js |
| backupExport | 39034 | 31 | — | 0570-back-pause.js |
| backupSaved | 39066 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39080 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39098 | 13 | — | 0570-back-pause.js |
| backupArrived | 39112 | 7 | — | 0570-back-pause.js |
| backupSheet | 39120 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39150 | 1 | — | 0570-back-pause.js |
| defineEach | 39152 | 13 | — | 0570-back-pause.js |
| backupApply | 39165 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39216 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39217 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39250 | 3 | — | 0580-boot.js |
| activeSkin | 39253 | 1 | — | 0580-boot.js |
| skinFace | 39255 | 6 | — | 0580-boot.js |
| openSettingAt | 39262 | 8 | — | 0580-boot.js |
| openThemes | 39271 | 5 | — | 0580-boot.js |
| closeSkinTip | 39281 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39282 | 21 | skinTip | 0580-boot.js |
| tellBars | 39306 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39316 | 7 | — | 0580-boot.js |
| addKeyHint | 39324 | 4 | — | 0580-boot.js |
| syncKeyHints | 39328 | 6 | — | 0580-boot.js |
| fitKeyHints | 39336 | 13 | — | 0580-boot.js |
| applyTheme | 39350 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39381 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39406 | 19 | — | 0580-boot.js |
| chooseLanguage | 39428 | 5 | — | 0580-boot.js |
| langAutoLabel | 39434 | 5 | — | 0580-boot.js |
| langAutoNote | 39439 | 1 | — | 0580-boot.js |
| setLanguage | 39440 | 27 | — | 0580-boot.js |
| laterScript | 39496 | 23 | — | 0580-boot.js |
| holdTaps | 39521 | 18 | — | 0580-boot.js |
| readKatex | 39540 | 19 | — | 0580-boot.js |
| afterStart | 39560 | 1 | — | 0580-boot.js |
| boot | 39561 | 34 | — | 0580-boot.js |
| startEngine | 39597 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39599 | 46 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39645 | 7 | — | 0580-boot.js |
