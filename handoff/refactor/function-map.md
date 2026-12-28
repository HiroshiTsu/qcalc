# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,629、ページの関数の一番上の関数 1,816、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24959 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33175 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32170 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26379 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5896 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34098 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24703 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27834 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29973 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15029 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36967 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18411 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27049 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23788 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9883 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21094 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35249 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22781 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21866 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18634 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12407 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23580 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31763 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28263 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19198 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34944 | 146 | tools | 0480-tools-1.js |
| revShells | 17890 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18154 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5192 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15733 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12577 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1934 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2929 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1755 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11625 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1941 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2434 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28444 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8991 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2896 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28557 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32042 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1938 | 62 | 2 | keepLine, releaseKept |
| histSel | 1915 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1943 | 8 | 2 | liveCell, liveCellOff |
| page | 2225 | 8 | 2 | setPage, settingsChanged |
| sugData | 13769 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1917 | 5 | 2 | memAdd, memOp |
| backupTip | 39167 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1915 | 4 | 2 | closeNews, showNews |
| fromBand | 1944 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5818 | 4 | 2 | commit, commitWork |
| stopping | 5818 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39232 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1915 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1943 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2014 | 2 | 2 | autoFold, foldKeys |
| refitT | 904 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 990 | 1 | 2 | openSettings, saveSettings |
| livePending | 1942 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3700 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5818 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13090 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13769 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37861 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38475 | 1 | 2 | fileSaved, saveText |
| S | 953 | 81 | 1 | openSettings |
| NF | 1022 | 46 | 1 | applyNumFmt |
| commaMode | 1022 | 30 | 1 | applyNumFmt |
| engineReady | 3700 | 13 | 1 | tryEngine |
| ansNos | 1773 | 10 | 1 | setAnsNos |
| PRO | 1313 | 6 | 1 | proChanged |
| dualKeys | 2434 | 6 | 1 | applyDualKeys |
| keysFolded | 2478 | 6 | 1 | foldKeys |
| rpnKeys | 2389 | 5 | 1 | buildKeypad |
| histTouching | 1957 | 4 | 1 | histTouchEnd |
| digitsSeen | 29389 | 4 | 1 | digitsMark |
| histReveal | 1947 | 3 | 1 | revealHistLine |
| pinch | 2074 | 3 | 1 | bindPinch |
| engineName | 37373 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| liveRes | 1942 | 2 | 1 | showPreview |
| progEl | 2606 | 2 | 1 | progBand |
| rpnEl | 2806 | 2 | 1 | rpnPaint |
| previewTimer | 3700 | 2 | 1 | exprChanged |
| busyTimer | 5818 | 2 | 1 | commitWork |
| flashTimer | 6189 | 2 | 1 | flashRecorded |
| iRad | 16144 | 2 | 1 | computeCurveSolid |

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
| textMax | 882 | 1 | — | 0040-settings.js |
| clampText | 883 | 1 | — | 0040-settings.js |
| textFactor | 884 | 1 | — | 0040-settings.js |
| textScale | 885 | 1 | — | 0040-settings.js |
| histScale | 886 | 1 | — | 0040-settings.js |
| wrapMode | 894 | 1 | — | 0040-settings.js |
| wrapChars | 895 | 1 | — | 0040-settings.js |
| applyWrap | 896 | 5 | — | 0040-settings.js |
| applyTextSize | 905 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 921 | 5 | refitT | 0040-settings.js |
| setTextFactor | 928 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1004 | 4 | — | 0050-number-format.js |
| localeFormat | 1011 | 11 | — | 0050-number-format.js |
| groupLike | 1029 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1044 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1086 | 14 | — | 0050-number-format.js |
| isDigit | 1100 | 1 | — | 0050-number-format.js |
| dotInComma | 1102 | 1 | — | 0050-number-format.js |
| ungroupDots | 1108 | 5 | — | 0050-number-format.js |
| unApart | 1116 | 1 | — | 0050-number-format.js |
| toInternal | 1117 | 12 | — | 0050-number-format.js |
| basedPoint | 1130 | 1 | — | 0050-number-format.js |
| toDisplay | 1135 | 1 | — | 0050-number-format.js |
| answerDisplay | 1137 | 1 | — | 0050-number-format.js |
| withSigns | 1138 | 7 | — | 0050-number-format.js |
| displayed | 1145 | 8 | — | 0050-number-format.js |
| mathSource | 1170 | 13 | — | 0050-number-format.js |
| commaMath | 1184 | 17 | — | 0050-number-format.js |
| decSign | 1202 | 1 | — | 0050-number-format.js |
| digitSpaces | 1214 | 27 | — | 0050-number-format.js |
| groupedRun | 1244 | 11 | — | 0050-number-format.js |
| barsProblem | 1258 | 5 | — | 0050-number-format.js |
| formatProblem | 1264 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1314 | 8 | — | 0060-pro.js |
| proOffered | 1322 | 1 | — | 0060-pro.js |
| hasPro | 1323 | 1 | — | 0060-pro.js |
| proGate | 1394 | 6 | — | 0060-pro.js |
| maxPrecision | 1400 | 1 | — | 0060-pro.js |
| try3dLeft | 1410 | 4 | — | 0060-pro.js |
| can3d | 1414 | 1 | — | 0060-pro.js |
| may3d | 1416 | 1 | — | 0060-pro.js |
| open3dOk | 1418 | 6 | — | 0060-pro.js |
| startTry3d | 1424 | 6 | — | 0060-pro.js |
| endTry3d | 1431 | 7 | — | 0060-pro.js |
| showTry3d | 1438 | 1 | — | 0060-pro.js |
| trycadLeft | 1443 | 1 | — | 0060-pro.js |
| trycadMark | 1447 | 1 | — | 0060-pro.js |
| trycadWasOn | 1448 | 1 | — | 0060-pro.js |
| cadOk | 1449 | 12 | — | 0060-pro.js |
| endTrycad | 1461 | 6 | — | 0060-pro.js |
| left3d | 1469 | 6 | — | 0060-pro.js |
| reviewApi | 1499 | 4 | — | 0060-pro.js |
| reviewRec | 1503 | 1 | — | 0060-pro.js |
| installTime | 1511 | 6 | — | 0060-pro.js |
| reviewWhy | 1518 | 22 | — | 0060-pro.js |
| reviewMoment | 1541 | 6 | — | 0060-pro.js |
| askReview | 1547 | 6 | — | 0060-pro.js |
| reviewNote | 1553 | 1 | — | 0060-pro.js |
| noteUse | 1559 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1564 | 9 | — | 0060-pro.js |
| reviewDone | 1574 | 7 | — | 0060-pro.js |
| decimalsOnly | 1588 | 1 | — | 0060-pro.js |
| withFraction | 1590 | 1 | — | 0060-pro.js |
| optsFor | 1591 | 4 | — | 0060-pro.js |
| addNotes | 1598 | 4 | — | 0060-pro.js |
| exactBeside | 1605 | 4 | — | 0060-pro.js |
| plainerForms | 1609 | 19 | — | 0060-pro.js |
| engineOpts | 1628 | 7 | — | 0060-pro.js |
| timeLimit | 1660 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1678 | 14 | — | 0070-history.js |
| histLineCheck | 1720 | 16 | — | 0070-history.js |
| validAnsNo | 1736 | 1 | — | 0070-history.js |
| histNoOf | 1754 | 1 | — | 0070-history.js |
| numberLines | 1757 | 6 | histNo | 0070-history.js |
| ansSkip | 1772 | 1 | — | 0070-history.js |
| setAnsNos | 1781 | 4 | ansNos | 0070-history.js |
| ansOf | 1787 | 13 | — | 0070-history.js |
| ansFollowHistory | 1802 | 9 | — | 0070-history.js |
| ansOfNow | 1812 | 7 | — | 0070-history.js |
| keepAsAns | 1821 | 15 | — | 0070-history.js |
| ansAgain | 1836 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1859 | 6 | — | 0070-history.js |
| ansNowAt | 1866 | 6 | — | 0070-history.js |
| toAsk | 1887 | 1 | — | 0070-history.js |
| askUses | 1888 | 16 | — | 0070-history.js |
| saveHistoryNow | 1905 | 1 | — | 0070-history.js |
| trimHistory | 1908 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1968 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1974 | 1 | — | 0080-elements-1.js |
| histUser | 1975 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1976 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2002 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2017 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2028 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2050 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2056 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2075 | 1 | — | 0080-elements-1.js |
| pinchApply | 2078 | 9 | — | 0080-elements-1.js |
| freezeLong | 2091 | 9 | — | 0080-elements-1.js |
| thawLong | 2100 | 1 | — | 0080-elements-1.js |
| bindPinch | 2101 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2211 | 1 | — | 0080-elements-1.js |
| makeKey | 2250 | 46 | — | 0080-elements-1.js |
| bindPress | 2299 | 25 | — | 0080-elements-1.js |
| openVarPop | 2327 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2339 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2345 | 1 | — | 0080-elements-1.js |
| symPage | 2349 | 23 | — | 0080-elements-1.js |
| symFields | 2373 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2390 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2436 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2459 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2460 | 12 | — | 0080-elements-1.js |
| foldKeys | 2479 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2495 | 35 | — | 0080-elements-1.js |
| setPage | 2530 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2543 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2556 | 9 | — | 0080-elements-1.js |
| progOn | 2576 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2577 | 4 | — | 0080-elements-1.js |
| progType | 2582 | 7 | — | 0080-elements-1.js |
| progInt | 2590 | 5 | — | 0080-elements-1.js |
| progParts | 2595 | 11 | — | 0080-elements-1.js |
| progBand | 2607 | 10 | progEl | 0080-elements-1.js |
| progSave | 2617 | 1 | — | 0080-elements-1.js |
| rpnClean | 2633 | 10 | — | 0080-elements-1.js |
| rpnItem | 2644 | 8 | — | 0080-elements-1.js |
| rpnLine | 2653 | 1 | — | 0080-elements-1.js |
| rpnFill | 2655 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2662 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2669 | 1 | — | 0080-elements-1.js |
| rpnSave | 2671 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2672 | 1 | — | 0080-elements-1.js |
| rpnKey | 2676 | 7 | — | 0080-elements-1.js |
| rpnArg | 2686 | 14 | — | 0080-elements-1.js |
| rpnWork | 2703 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2713 | 1 | — | 0080-elements-1.js |
| rpnTake | 2714 | 16 | — | 0080-elements-1.js |
| rpnOp | 2730 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2755 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2766 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2777 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2783 | 7 | — | 0080-elements-1.js |
| rpnShown | 2794 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2807 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2836 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2839 | 6 | — | 0080-elements-1.js |
| progRefresh | 2846 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2851 | 37 | — | 0080-elements-1.js |
| offerUndo | 2897 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2902 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2920 | 6 | — | 0080-elements-1.js |
| nfOpts | 2930 | 1 | — | 0080-elements-1.js |
| tgt | 2934 | 1 | — | 0080-elements-1.js |
| boxed | 2934 | 1 | — | 0080-elements-1.js |
| targetChanged | 2937 | 1 | — | 0080-elements-1.js |
| boxSelected | 2939 | 1 | — | 0080-elements-1.js |
| stepOver | 2941 | 1 | — | 0080-elements-1.js |
| insert | 2942 | 34 | — | 0080-elements-1.js |
| naturalKey | 2981 | 17 | — | 0080-elements-1.js |
| naturalMove | 3000 | 11 | — | 0080-elements-1.js |
| mlOn | 3019 | 1 | — | 0080-elements-1.js |
| mlSetup | 3030 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3061 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3063 | 1 | — | 0080-elements-1.js |
| mlFromField | 3067 | 22 | — | 0080-elements-1.js |
| mlPlain | 3089 | 5 | — | 0080-elements-1.js |
| mlChanged | 3096 | 9 | — | 0080-elements-1.js |
| mlText | 3105 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3106 | 2 | — | 0080-elements-1.js |
| mlWords | 3109 | 5 | — | 0080-elements-1.js |
| mlInsert | 3115 | 14 | — | 0080-elements-1.js |
| mlAction | 3130 | 8 | — | 0080-elements-1.js |
| action | 3138 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3228 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3347 | 14 | — | 0080-elements-1.js |
| autosize | 3361 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3383 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3390 | 15 | — | 0080-elements-1.js |
| revealX | 3405 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3428 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3463 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3464 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3500 | 1 | — | 0086-key-modes.js |
| kmParen | 3502 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3508 | 5 | — | 0086-key-modes.js |
| kmBuild | 3513 | 12 | — | 0086-key-modes.js |
| firstModes | 3526 | 5 | — | 0086-key-modes.js |
| kmTitle | 3539 | 1 | — | 0086-key-modes.js |
| kmChoose | 3540 | 5 | — | 0086-key-modes.js |
| kmSet | 3545 | 4 | — | 0086-key-modes.js |
| kmSync | 3550 | 23 | — | 0086-key-modes.js |
| kmLeave | 3574 | 1 | — | 0086-key-modes.js |
| focusExpr | 3575 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3589 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3608 | 9 | — | 0090-elements-2.js |
| givenExpr | 3624 | 44 | — | 0090-elements-2.js |
| stopped | 3669 | 1 | — | 0090-elements-2.js |
| partOnly | 3671 | 14 | — | 0090-elements-2.js |
| leftOver | 3686 | 4 | — | 0090-elements-2.js |
| normalizeField | 3690 | 7 | — | 0090-elements-2.js |
| draftNow | 3702 | 1 | — | 0090-elements-2.js |
| noteField | 3707 | 9 | — | 0090-elements-2.js |
| stepField | 3716 | 13 | — | 0090-elements-2.js |
| syncTyping | 3752 | 1 | — | 0090-elements-2.js |
| exprChanged | 3753 | 21 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3776 | 1 | — | 0090-elements-2.js |
| asRead | 3777 | 1 | — | 0090-elements-2.js |
| treeProblem | 3785 | 28 | — | 0090-elements-2.js |
| isOpen | 3814 | 1 | — | 0090-elements-2.js |
| updateMathView | 3818 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3851 | 9 | — | 0090-elements-2.js |
| mathMarks | 3863 | 9 | — | 0090-elements-2.js |
| naturalSource | 3878 | 8 | — | 0090-elements-2.js |
| revealAt | 3886 | 10 | — | 0090-elements-2.js |
| revealIn | 3897 | 5 | — | 0090-elements-2.js |
| inputNotes | 3948 | 72 | — | 0090-elements-2.js |
| withNotes | 4022 | 10 | — | 0090-elements-2.js |
| previewFor | 4034 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4059 | 9 | — | 0090-elements-2.js |
| previewRefs | 4071 | 9 | — | 0090-elements-2.js |
| stopPreview | 4082 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4083 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4122 | 17 | — | 0090-elements-2.js |
| resultOf | 4141 | 1 | — | 0090-elements-2.js |
| shownText | 4142 | 6 | — | 0090-elements-2.js |
| displayResult | 4148 | 7 | — | 0090-elements-2.js |
| typedAgain | 4159 | 5 | — | 0090-elements-2.js |
| copyResultText | 4164 | 5 | — | 0090-elements-2.js |
| latexOf | 4172 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4206 | 20 | — | 0090-elements-2.js |
| ungroupText | 4228 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4234 | 4 | — | 0090-elements-2.js |
| resultText | 4238 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4249 | 40 | — | 0090-elements-2.js |
| supText | 4302 | 1 | — | 0090-elements-2.js |
| topApprox | 4304 | 13 | — | 0090-elements-2.js |
| answerWords | 4320 | 6 | — | 0090-elements-2.js |
| resultLines | 4327 | 7 | — | 0090-elements-2.js |
| hasUnits | 4335 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4343 | 7 | — | 0090-elements-2.js |
| numberNodes | 4353 | 41 | — | 0090-elements-2.js |
| plainInto | 4395 | 14 | — | 0090-elements-2.js |
| groupText | 4415 | 14 | — | 0090-elements-2.js |
| mathWords | 4433 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4497 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4528 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4565 | 7 | — | 0090-elements-2.js |
| showResult | 4572 | 20 | — | 0090-elements-2.js |
| showReply | 4592 | 1 | — | 0090-elements-2.js |
| fitLines | 4595 | 34 | — | 0090-elements-2.js |
| isMathWord | 4632 | 1 | — | 0090-elements-2.js |
| mathResult | 4635 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4849 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4850 | 6 | — | 0090-elements-2.js |
| argName | 4936 | 8 | — | 0090-elements-2.js |
| argNames | 4944 | 1 | — | 0090-elements-2.js |
| kindText | 4945 | 7 | — | 0090-elements-2.js |
| localMessage | 4954 | 16 | — | 0090-elements-2.js |
| sayable | 4978 | 1 | — | 0090-elements-2.js |
| POLE | 4979 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4980 | 1 | — | 0090-elements-2.js |
| typedCall | 4982 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4986 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4997 | 1 | — | 0100-giac-1.js |
| casKind | 5001 | 4 | — | 0100-giac-1.js |
| lateReply | 5005 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5007 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5020 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5021 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5031 | 7 | — | 0100-giac-1.js |
| casHint | 5039 | 13 | — | 0100-giac-1.js |
| casLoad | 5055 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5059 | 9 | — | 0100-giac-1.js |
| casFailText | 5070 | 1 | — | 0100-giac-1.js |
| casPlain | 5077 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5078 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5083 | 6 | — | 0100-giac-1.js |
| casChecks | 5092 | 1 | — | 0100-giac-1.js |
| casSame | 5093 | 1 | — | 0100-giac-1.js |
| casClose | 5093 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5094 | 1 | — | 0100-giac-1.js |
| casCheck | 5094 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5101 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5131 | 21 | — | 0100-giac-1.js |
| casAngled | 5157 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5163 | 16 | — | 0100-giac-1.js |
| casSigned | 5182 | 9 | — | 0100-giac-1.js |
| casTry | 5192 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5340 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5363 | 65 | — | 0100-giac-1.js |
| whyNone | 5429 | 6 | — | 0100-giac-1.js |
| topArgs | 5436 | 10 | — | 0100-giac-1.js |
| orderNote | 5448 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5451 | 1 | — | 0100-giac-1.js |
| engineForm | 5452 | 1 | — | 0100-giac-1.js |
| exactAgain | 5463 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5474 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5512 | 15 | — | 0100-giac-1.js |
| quantityName | 5527 | 1 | — | 0100-giac-1.js |
| dimText | 5529 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5541 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5551 | 11 | — | 0100-giac-1.js |
| targetOf | 5563 | 19 | — | 0100-giac-1.js |
| dimSum | 5583 | 1 | — | 0100-giac-1.js |
| powersOf | 5584 | 1 | — | 0100-giac-1.js |
| sourceOf | 5586 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5605 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5606 | 1 | — | 0100-giac-1.js |
| otherKind | 5607 | 1 | — | 0100-giac-1.js |
| nearKind | 5610 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5668 | 25 | — | 0100-giac-1.js |
| showPreview | 5701 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5713 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5714 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5715 | 39 | — | 0100-giac-1.js |
| inchHint | 5757 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5771 | 1 | — | 0100-giac-1.js |
| symbolNote | 5774 | 21 | — | 0100-giac-1.js |
| inNote | 5796 | 4 | — | 0100-giac-1.js |
| inchNote | 5800 | 10 | — | 0100-giac-1.js |
| cutMessage | 5811 | 6 | — | 0100-giac-1.js |
| STARTING | 5818 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5833 | 1 | — | 0100-giac-1.js |
| fieldStep | 5834 | 1 | — | 0100-giac-1.js |
| later | 5835 | 1 | — | 0100-giac-1.js |
| waits | 5836 | 1 | — | 0100-giac-1.js |
| commit | 5857 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5876 | 5 | — | 0100-giac-1.js |
| unanswered | 5883 | 7 | — | 0100-giac-1.js |
| exactCame | 5893 | 3 | — | 0100-giac-1.js |
| commitWork | 5896 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6181 | 1 | — | 0100-giac-1.js |
| keptStale | 6182 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6186 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6190 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6201 | 11 | — | 0100-giac-1.js |
| keepLine | 6212 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6253 | 20 | — | 0100-giac-1.js |
| releaseKept | 6275 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6307 | 1 | — | 0100-giac-1.js |
| keptCut | 6314 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6365 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6390 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6423 | 16 | — | 0100-giac-1.js |
| definitionKept | 6441 | 23 | — | 0100-giac-1.js |
| definitionMade | 6464 | 11 | — | 0100-giac-1.js |
| setInput | 6475 | 12 | — | 0100-giac-1.js |
| hasAns | 6493 | 1 | — | 0110-giac-2.js |
| ansResolved | 6494 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6515 | 7 | — | 0110-giac-2.js |
| announce | 6547 | 7 | — | 0110-giac-2.js |
| formBoxes | 6580 | 1 | — | 0110-giac-2.js |
| cfRow | 6582 | 1 | — | 0110-giac-2.js |
| cfCol | 6583 | 1 | — | 0110-giac-2.js |
| cfOp | 6584 | 1 | — | 0110-giac-2.js |
| cfBig | 6585 | 1 | — | 0110-giac-2.js |
| cfT | 6586 | 1 | — | 0110-giac-2.js |
| cfLbl | 6587 | 1 | — | 0110-giac-2.js |
| textWidth | 6687 | 1 | — | 0110-giac-2.js |
| cfTeX | 6689 | 1 | — | 0110-giac-2.js |
| renderTeX | 6690 | 4 | — | 0110-giac-2.js |
| scanBox | 6698 | 11 | — | 0110-giac-2.js |
| boxText | 6710 | 5 | — | 0110-giac-2.js |
| asUnknown | 6718 | 5 | — | 0110-giac-2.js |
| formUnknown | 6726 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6728 | 9 | — | 0110-giac-2.js |
| formVar | 6738 | 5 | — | 0110-giac-2.js |
| formValue | 6743 | 10 | — | 0110-giac-2.js |
| eqNames | 6754 | 4 | — | 0110-giac-2.js |
| countEq | 6758 | 1 | — | 0110-giac-2.js |
| formProblems | 6760 | 36 | — | 0110-giac-2.js |
| formMissing | 6797 | 9 | — | 0110-giac-2.js |
| openForm | 6807 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6930 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6992 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7016 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7066 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7070 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7105 | 7 | — | 0110-giac-2.js |
| showCellPos | 7112 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7117 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7146 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7156 | 1 | — | 0110-giac-2.js |
| buildEquations | 7157 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7191 | 2 | — | 0110-giac-2.js |
| removeEquation | 7193 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7204 | 6 | — | 0110-giac-2.js |
| eqSide | 7211 | 5 | — | 0110-giac-2.js |
| solveExpr | 7216 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7230 | 4 | — | 0110-giac-2.js |
| closeForm | 7234 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7246 | 4 | — | 0110-giac-2.js |
| focusBox | 7253 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7262 | 11 | — | 0110-giac-2.js |
| formEnter | 7276 | 17 | — | 0110-giac-2.js |
| formChanged | 7293 | 68 | — | 0110-giac-2.js |
| revealResult | 7365 | 14 | — | 0110-giac-2.js |
| formInsert | 7380 | 17 | — | 0110-giac-2.js |
| formCalculate | 7397 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7430 | 8 | — | 0110-giac-2.js |
| formRestore | 7438 | 8 | — | 0110-giac-2.js |
| formRemember | 7447 | 19 | — | 0110-giac-2.js |
| keepDraft | 7469 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7474 | 5 | — | 0110-giac-2.js |
| formStep | 7480 | 14 | — | 0110-giac-2.js |
| formClear | 7494 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7505 | 23 | — | 0110-giac-2.js |
| matrixCells | 7529 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7539 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7552 | 8 | — | 0110-giac-2.js |
| tableIn | 7569 | 18 | — | 0110-giac-2.js |
| splitRow | 7587 | 1 | — | 0110-giac-2.js |
| pasteValue | 7603 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7611 | 10 | — | 0110-giac-2.js |
| pastedValues | 7622 | 7 | — | 0110-giac-2.js |
| pastedCells | 7630 | 8 | — | 0110-giac-2.js |
| pasteText | 7640 | 6 | — | 0110-giac-2.js |
| clipApi | 7649 | 1 | — | 0110-giac-2.js |
| clipShow | 7652 | 4 | — | 0110-giac-2.js |
| clipLook | 7656 | 8 | — | 0110-giac-2.js |
| clipPaste | 7664 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7677 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7746 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7755 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7784 | 27 | — | 0110-giac-2.js |
| parseBlock | 7812 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7826 | 21 | — | 0110-giac-2.js |
| formPaste | 7847 | 28 | — | 0110-giac-2.js |
| splitTop | 7877 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7888 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7931 | 9 | — | 0110-giac-2.js |
| hasX | 7946 | 1 | — | 0110-giac-2.js |
| r6 | 7947 | 1 | — | 0110-giac-2.js |
| eqVars | 7948 | 4 | — | 0110-giac-2.js |
| formGraphable | 7952 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7972 | 12 | — | 0110-giac-2.js |
| around | 7984 | 1 | — | 0110-giac-2.js |
| pairText | 7986 | 1 | — | 0110-giac-2.js |
| formGraph | 7987 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8071 | 11 | — | 0120-giac-3.js |
| plotSystem | 8083 | 15 | — | 0120-giac-3.js |
| matrixRows | 8109 | 15 | — | 0120-giac-3.js |
| graphRoute | 8124 | 39 | — | 0120-giac-3.js |
| graphOf | 8163 | 23 | — | 0120-giac-3.js |
| graphLabel | 8187 | 2 | — | 0120-giac-3.js |
| plottable | 8194 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8203 | 1 | — | 0120-giac-3.js |
| beforeClose | 8205 | 4 | — | 0120-giac-3.js |
| selectBox | 8211 | 17 | — | 0120-giac-3.js |
| firstPart | 8230 | 1 | — | 0120-giac-3.js |
| referenceParts | 8244 | 1 | — | 0120-giac-3.js |
| referenceText | 8245 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8246 | 1 | — | 0120-giac-3.js |
| lineRefs | 8248 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8249 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8276 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8298 | 1 | — | 0120-giac-3.js |
| asValue | 8301 | 1 | — | 0120-giac-3.js |
| refsPut | 8303 | 23 | — | 0120-giac-3.js |
| putAns | 8332 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8343 | 1 | — | 0120-giac-3.js |
| isOwnName | 8354 | 1 | — | 0120-giac-3.js |
| ansApart | 8355 | 1 | — | 0120-giac-3.js |
| ansFixed | 8356 | 12 | — | 0120-giac-3.js |
| ansNot | 8368 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8382 | 1 | — | 0120-giac-3.js |
| hasConstant | 8415 | 4 | — | 0120-giac-3.js |
| rowValue | 8420 | 9 | — | 0120-giac-3.js |
| wrapValue | 8434 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8437 | 7 | — | 0120-giac-3.js |
| roundHowText | 8445 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8451 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8457 | 1 | — | 0120-giac-3.js |
| sureZeros | 8462 | 6 | — | 0120-giac-3.js |
| endsOf | 8469 | 4 | — | 0120-giac-3.js |
| farFrom | 8474 | 8 | — | 0120-giac-3.js |
| halfUlp | 8483 | 1 | — | 0120-giac-3.js |
| keptValue | 8491 | 11 | — | 0120-giac-3.js |
| applyUnc | 8504 | 1 | — | 0120-giac-3.js |
| settlePM | 8509 | 1 | — | 0120-giac-3.js |
| settleUnc | 8514 | 24 | — | 0120-giac-3.js |
| pmRight | 8555 | 1 | — | 0120-giac-3.js |
| lossKind | 8556 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8571 | 1 | — | 0120-giac-3.js |
| lossFound | 8575 | 18 | — | 0120-giac-3.js |
| settleLoss | 8595 | 35 | — | 0120-giac-3.js |
| lossPreview | 8632 | 6 | — | 0120-giac-3.js |
| decParts | 8640 | 1 | — | 0120-giac-3.js |
| sigDigits | 8642 | 1 | — | 0120-giac-3.js |
| roundSig | 8644 | 1 | — | 0120-giac-3.js |
| decAgree | 8646 | 1 | — | 0120-giac-3.js |
| curPrecision | 8648 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8652 | 1 | — | 0120-giac-3.js |
| ansBack | 8668 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8686 | 1 | — | 0120-giac-3.js |
| bigGet | 8692 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8695 | 1 | — | 0120-giac-3.js |
| bigTried | 8696 | 1 | — | 0120-giac-3.js |
| hpGet | 8697 | 1 | — | 0120-giac-3.js |
| selUnc | 8701 | 5 | — | 0120-giac-3.js |
| lineUsable | 8707 | 1 | — | 0120-giac-3.js |
| refApprox | 8709 | 7 | — | 0120-giac-3.js |
| refineRefs | 8720 | 36 | — | 0120-giac-3.js |
| askExact | 8766 | 8 | — | 0120-giac-3.js |
| askValue | 8774 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8790 | 23 | — | 0120-giac-3.js |
| knowSure | 8815 | 26 | — | 0120-giac-3.js |
| sureRefs | 8842 | 6 | — | 0120-giac-3.js |
| lineAgain | 8853 | 1 | — | 0120-giac-3.js |
| ungrouped | 8854 | 1 | — | 0120-giac-3.js |
| bigExact | 8855 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8896 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8908 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8914 | 4 | — | 0120-giac-3.js |
| insertResult | 8919 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8958 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8967 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8969 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8975 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8976 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8984 | 1 | — | 0120-giac-3.js |
| renderHistory | 8992 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9031 | 6 | — | 0120-giac-3.js |
| drawOlder | 9037 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9055 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9059 | 12 | — | 0120-giac-3.js |
| historyItem | 9072 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9135 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9161 | 16 | — | 0120-giac-3.js |
| oneItems | 9184 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9185 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9186 | 11 | — | 0120-giac-3.js |
| oneLines | 9197 | 14 | — | 0120-giac-3.js |
| edgeFade | 9213 | 6 | — | 0120-giac-3.js |
| fadeSel | 9223 | 1 | — | 0120-giac-3.js |
| fadesIn | 9224 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9237 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9250 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9281 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9333 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9334 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9342 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9377 | 1 | — | 0120-giac-3.js |
| historyMenu | 9378 | 93 | — | 0120-giac-3.js |
| functionOfX | 9473 | 8 | — | 0120-giac-3.js |
| outerParens | 9482 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9497 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9556 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9566 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9578 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9593 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9598 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9611 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9613 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9626 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9629 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9650 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9656 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9657 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9664 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9694 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9695 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9699 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9717 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9835 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9883 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10074 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10136 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10171 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10192 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11306 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11320 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11323 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11329 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11330 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11347 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11351 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11352 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11364 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11374 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11436 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11476 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11609 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11651 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11658 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11659 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11671 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11672 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11673 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11674 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11680 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11706 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11720 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11727 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11743 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11812 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11854 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11863 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11872 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11881 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11891 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11907 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11915 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11921 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11937 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11942 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11954 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11955 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11957 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11960 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11966 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11979 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11980 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11982 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11989 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12010 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12021 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12032 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12053 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12063 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12073 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12080 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12088 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12089 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12138 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12142 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12152 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12201 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12219 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12220 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12221 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12222 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12225 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12230 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12237 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12240 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12253 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12255 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12266 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12274 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12302 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12304 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12318 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12334 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12368 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12382 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12389 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12390 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12402 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12407 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12569 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12579 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12597 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12606 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12627 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12633 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12654 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12660 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12670 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12685 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12718 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12723 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12762 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12792 | 4 | — | 0150-a-line-of-the.js |
| layers | 12796 | 17 | — | 0150-a-line-of-the.js |
| panel | 12815 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12860 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12935 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12966 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12983 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13034 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13064 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13091 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13096 | 14 | — | 0160-examples.js |
| runStarter | 13110 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13120 | 1 | — | 0160-examples.js |
| useExample | 13262 | 4 | — | 0160-examples.js |
| openExamples | 13266 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13302 | 8 | — | 0170-catalogs.js |
| readCatalog | 13317 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13383 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13391 | 7 | — | 0170-catalogs.js |
| catName | 13439 | 1 | — | 0170-catalogs.js |
| openCatalog | 13609 | 67 | — | 0170-catalogs.js |
| localName | 13681 | 8 | — | 0170-catalogs.js |
| catalogRow | 13689 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13729 | 6 | — | 0170-catalogs.js |
| argSep | 13737 | 1 | — | 0170-catalogs.js |
| syntaxText | 13738 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13749 | 4 | — | 0170-catalogs.js |
| useItem | 13753 | 5 | — | 0170-catalogs.js |
| unitText | 13796 | 5 | — | 0170-catalogs.js |
| loadSugData | 13801 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13808 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13836 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13852 | 15 | — | 0170-catalogs.js |
| unitsIn | 13869 | 14 | — | 0170-catalogs.js |
| unitNote | 13883 | 1 | — | 0170-catalogs.js |
| conversionChips | 13923 | 13 | — | 0170-catalogs.js |
| nameChips | 13938 | 40 | — | 0170-catalogs.js |
| unitCategory | 13979 | 4 | — | 0170-catalogs.js |
| showSuggest | 13983 | 11 | — | 0170-catalogs.js |
| applySuggest | 13995 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14022 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14064 | 62 | — | 0170-catalogs.js |
| argContext | 14132 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14150 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14187 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14219 | 1 | — | 0180-plot.js |
| topParts | 14221 | 12 | — | 0180-plot.js |
| topEquals | 14234 | 9 | — | 0180-plot.js |
| polarText | 14244 | 1 | — | 0180-plot.js |
| lineItems | 14246 | 28 | — | 0180-plot.js |
| equal2dKey | 14278 | 1 | — | 0180-plot.js |
| equal2dFor | 14279 | 9 | — | 0180-plot.js |
| plotItems | 14288 | 7 | — | 0180-plot.js |
| itemDefines | 14298 | 1 | — | 0180-plot.js |
| boxKind | 14313 | 1 | — | 0180-plot.js |
| tRange | 14315 | 1 | — | 0180-plot.js |
| sampleCurve | 14317 | 28 | — | 0180-plot.js |
| marchCells | 14347 | 48 | — | 0180-plot.js |
| gridAxis | 14395 | 1 | — | 0180-plot.js |
| computeImplicit | 14397 | 50 | — | 0180-plot.js |
| implicitWindow | 14448 | 8 | — | 0180-plot.js |
| shownExpr | 14459 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14471 | 1 | — | 0190-sliders.js |
| fkLetters | 14474 | 4 | — | 0190-sliders.js |
| sliderLetters | 14478 | 10 | — | 0190-sliders.js |
| withSliders | 14489 | 4 | — | 0190-sliders.js |
| sliderOf | 14496 | 9 | — | 0190-sliders.js |
| sliderSet | 14505 | 5 | — | 0190-sliders.js |
| sliderValues | 14510 | 5 | — | 0190-sliders.js |
| sliderShown | 14515 | 1 | — | 0190-sliders.js |
| sliderBox | 14518 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14646 | 22 | — | 0190-sliders.js |
| sliderGif | 14670 | 39 | — | 0190-sliders.js |
| frameWithBand | 14710 | 12 | — | 0190-sliders.js |
| closedCurve | 14724 | 6 | — | 0190-sliders.js |
| selfCrossings | 14736 | 35 | — | 0190-sliders.js |
| crossesItself | 14771 | 40 | — | 0190-sliders.js |
| polarCover | 14820 | 42 | — | 0190-sliders.js |
| overlapShare | 14862 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14902 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14933 | 1 | — | 0190-sliders.js |
| curveValue | 14934 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14955 | 23 | — | 0190-sliders.js |
| computeCurves | 14978 | 12 | — | 0190-sliders.js |
| curvesBox | 14991 | 8 | — | 0190-sliders.js |
| drawCurves | 14999 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15019 | 10 | — | 0190-sliders.js |
| openPlot | 15029 | 213 | — | 0190-sliders.js |
| openPlotWith | 15250 | 30 | — | 0190-sliders.js |
| askEngine | 15285 | 4 | — | 0190-sliders.js |
| askNumber | 15294 | 4 | — | 0190-sliders.js |
| askText | 15300 | 1 | — | 0190-sliders.js |
| withoutC | 15304 | 8 | — | 0190-sliders.js |
| applyPending | 15313 | 45 | — | 0190-sliders.js |
| compute | 15358 | 98 | — | 0190-sliders.js |
| autoView | 15456 | 50 | — | 0190-sliders.js |
| ctlRoom | 15507 | 4 | — | 0190-sliders.js |
| withoutRoom | 15512 | 5 | — | 0190-sliders.js |
| gifRoom | 15518 | 5 | — | 0190-sliders.js |
| niceStep | 15523 | 6 | — | 0190-sliders.js |
| fmt | 15530 | 7 | — | 0190-sliders.js |
| gridValues | 15539 | 8 | — | 0190-sliders.js |
| viewOk | 15548 | 4 | — | 0190-sliders.js |
| draw | 15552 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15663 | 27 | — | 0190-sliders.js |
| shortValue | 15692 | 10 | — | 0190-sliders.js |
| zoom | 15702 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15733 | 134 | — | 0190-sliders.js |
| showPoint | 15867 | 22 | — | 0190-sliders.js |
| setItems | 15890 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15922 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15970 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15971 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15976 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15992 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15996 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15997 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16012 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16041 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16055 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16080 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16142 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16147 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16148 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16150 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16154 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16166 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16180 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16186 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16195 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16221 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16239 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16263 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16275 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16284 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16287 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16289 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16297 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16317 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16340 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16348 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16350 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16364 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16390 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16392 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16398 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16420 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16422 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16442 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16465 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16471 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16478 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16500 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16531 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16537 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16547 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16579 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16599 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16601 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16611 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16629 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16637 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16644 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16661 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16673 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16686 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16688 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16693 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16699 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16700 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16702 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16703 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16710 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16720 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16728 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16780 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16801 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16806 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16814 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16829 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16861 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16930 | 65 | — | 0230-area.js |
| syncAreaBox | 16996 | 8 | — | 0230-area.js |
| setAreaOpen | 17006 | 11 | — | 0230-area.js |
| revToggled | 17019 | 11 | — | 0230-area.js |
| revFailed | 17038 | 6 | — | 0230-area.js |
| revLit | 17044 | 1 | — | 0230-area.js |
| revTo3d | 17045 | 25 | — | 0230-area.js |
| revHint | 17072 | 13 | — | 0230-area.js |
| revReady | 17087 | 7 | — | 0230-area.js |
| buildShapes | 17098 | 27 | — | 0230-area.js |
| buildShapes2d | 17125 | 1 | — | 0230-area.js |
| drawShape2d | 17128 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17140 | 23 | — | 0230-area.js |
| areaG | 17163 | 1 | — | 0230-area.js |
| areaTyped | 17167 | 1 | — | 0230-area.js |
| areaPairChanged | 17168 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17240 | 16 | — | 0230-area.js |
| findCrossings | 17260 | 44 | — | 0230-area.js |
| crossingsOver | 17307 | 12 | — | 0230-area.js |
| short | 17320 | 1 | — | 0230-area.js |
| splitRoots | 17322 | 8 | — | 0230-area.js |
| computeArea | 17333 | 12 | — | 0230-area.js |
| areaNotDrawn | 17346 | 10 | — | 0230-area.js |
| areaKey | 17357 | 4 | — | 0230-area.js |
| showAreaMode | 17361 | 7 | — | 0230-area.js |
| setAreaMode | 17368 | 11 | — | 0230-area.js |
| revealArea | 17380 | 9 | — | 0230-area.js |
| computeAreaOnly | 17390 | 95 | — | 0230-area.js |
| seriesY | 17487 | 11 | — | 0230-area.js |
| drawArea | 17498 | 88 | — | 0230-area.js |
| fmtK | 17587 | 5 | — | 0230-area.js |
| revState | 17593 | 4 | — | 0230-area.js |
| revUndoable | 17597 | 12 | — | 0230-area.js |
| revRestore | 17609 | 7 | — | 0230-area.js |
| revOpen | 17617 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17636 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17637 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17639 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17644 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17656 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17659 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17672 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17687 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17736 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17743 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17750 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17761 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17784 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17805 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17819 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17829 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17833 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17888 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17890 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18036 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18063 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18154 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18300 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18332 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18345 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18361 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18362 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18364 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18376 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18389 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18396 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18400 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18411 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18617 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18634 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18800 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18818 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18821 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18845 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18865 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18872 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18897 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18910 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18976 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19089 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19124 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19137 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19167 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19189 | 1 | — | 0260-volume.js |
| shapeTo3d | 19191 | 7 | — | 0260-volume.js |
| buildVolume3d | 19198 | 146 | — | 0260-volume.js |
| volumeAuto | 19346 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19358 | 7 | — | 0260-volume.js |
| drawSphere | 19367 | 26 | — | 0260-volume.js |
| clearVolume | 19394 | 8 | — | 0260-volume.js |
| setVolumeShade | 19404 | 15 | — | 0260-volume.js |
| solidNow | 19427 | 7 | — | 0260-volume.js |
| showSolidValues | 19434 | 17 | — | 0260-volume.js |
| solidRefresh | 19452 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19457 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19464 | 30 | — | 0260-volume.js |
| volumeSetup | 19495 | 10 | — | 0260-volume.js |
| realRegion | 19515 | 10 | — | 0260-volume.js |
| findRealRegion | 19525 | 58 | — | 0260-volume.js |
| signChanges | 19584 | 9 | — | 0260-volume.js |
| polar | 19593 | 1 | — | 0260-volume.js |
| regionExpr | 19596 | 6 | — | 0260-volume.js |
| regionNumeric | 19604 | 10 | — | 0260-volume.js |
| regionDigits | 19615 | 1 | — | 0260-volume.js |
| regionExact | 19621 | 1 | — | 0260-volume.js |
| regionIntegral | 19624 | 8 | — | 0260-volume.js |
| aboutValue | 19633 | 1 | — | 0260-volume.js |
| computeVolume | 19636 | 32 | — | 0260-volume.js |
| encOffer | 19671 | 9 | — | 0260-volume.js |
| computeSurface | 19682 | 71 | — | 0260-volume.js |
| encD | 19776 | 1 | — | 0260-volume.js |
| encGrid | 19778 | 5 | — | 0260-volume.js |
| encParts | 19784 | 22 | — | 0260-volume.js |
| encEdge | 19808 | 14 | — | 0260-volume.js |
| nearSimples | 19823 | 12 | — | 0260-volume.js |
| nearSimple | 19835 | 1 | — | 0260-volume.js |
| shiftSq | 19837 | 1 | — | 0260-volume.js |
| encValues | 19839 | 1 | — | 0260-volume.js |
| encRound | 19841 | 39 | — | 0260-volume.js |
| encRect | 19882 | 33 | — | 0260-volume.js |
| encSum | 19917 | 28 | — | 0260-volume.js |
| encNumeric | 19947 | 6 | — | 0260-volume.js |
| encText | 19954 | 12 | — | 0260-volume.js |
| encExpr | 19968 | 13 | — | 0260-volume.js |
| encIntegral | 19983 | 20 | — | 0260-volume.js |
| encRegion | 20006 | 34 | — | 0260-volume.js |
| computeEnclosed | 20041 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20131 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20132 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20145 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20157 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20178 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20180 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20280 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20353 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20370 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20370 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20372 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20380 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20395 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20403 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20409 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20444 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20454 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20466 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20550 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20556 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20565 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20644 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20646 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20655 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20680 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20711 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20777 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20797 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20810 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20821 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20822 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20828 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20886 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20887 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20887 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20888 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20889 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20890 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20891 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20928 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20942 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20943 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20949 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20973 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20982 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21017 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21024 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21027 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21034 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21052 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21059 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21087 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21093 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21094 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21284 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21297 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21347 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21355 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21371 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21405 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21423 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21424 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21431 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21437 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21449 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21454 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21469 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21488 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21509 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21559 | 10 | — | 0290-3d-plot-1.js |
| labText | 21570 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21573 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21574 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21585 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21600 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21605 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21624 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21639 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21668 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21670 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21672 | 1 | — | 0290-3d-plot-1.js |
| digits | 21674 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21684 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21688 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21695 | 29 | — | 0290-3d-plot-1.js |
| digText | 21725 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21734 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21736 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21738 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21742 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21754 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21834 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21843 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21859 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21866 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22039 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22066 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22095 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22116 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22128 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22141 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22154 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22212 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22215 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22244 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22322 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22353 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22394 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22439 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22446 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22452 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22461 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22466 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22472 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22473 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22474 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22478 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22479 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22480 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22488 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22540 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22564 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22621 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22651 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22684 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22708 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22715 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22774 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22781 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22992 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23011 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23054 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23057 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23058 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23060 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23064 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23070 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23185 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23234 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23254 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23389 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23402 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23459 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23580 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23745 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23788 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23989 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24010 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24012 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24023 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24042 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24073 | 1 | — | 0310-3d-plot-3.js |
| pp | 24075 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24078 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24085 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24095 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24102 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24140 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24180 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24188 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24195 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24225 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24227 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24234 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24251 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24265 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24340 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24455 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24525 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24554 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24607 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24632 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24691 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24703 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24955 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24959 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25746 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25759 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25780 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25811 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26031 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26032 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26034 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26043 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26044 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26046 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26049 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26050 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26056 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26067 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26068 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26081 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26114 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26128 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26148 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26171 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26195 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26215 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26232 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26237 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26243 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26257 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26258 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26275 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26301 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26315 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26339 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26352 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26379 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26923 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26929 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26933 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26934 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26935 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26941 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26960 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27018 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27022 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27028 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27036 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27049 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27254 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27311 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27314 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27317 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27318 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27319 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27345 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27352 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27364 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27373 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27393 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27416 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27422 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27426 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27445 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27483 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27527 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27561 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27563 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27564 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27570 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27572 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27584 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27597 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27609 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27620 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27639 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27652 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27674 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27681 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27693 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27698 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27743 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27771 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27786 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27834 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28082 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28107 | 14 | — | 0380-user-definitions.js |
| noteNames | 28122 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28141 | 8 | — | 0380-user-definitions.js |
| noArgument | 28150 | 1 | — | 0380-user-definitions.js |
| savedForm | 28152 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28157 | 30 | — | 0380-user-definitions.js |
| renameDef | 28191 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28202 | 5 | — | 0380-user-definitions.js |
| defsNow | 28240 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28246 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28262 | 1 | — | 0380-user-definitions.js |
| openDefs | 28263 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28418 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28426 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28445 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28473 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28483 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28484 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28493 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28504 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28514 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28558 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28579 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28591 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28604 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28617 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28618 | 28 | — | 0400-history-search-selection.js |
| selKey | 28651 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28652 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28676 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28701 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28709 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28738 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28745 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28759 | 15 | — | 0400-history-search-selection.js |
| selMore | 28774 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28847 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28852 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28864 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28865 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28881 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28890 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28920 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28934 | 7 | — | 0410-memory-keys.js |
| showMemory | 28941 | 12 | — | 0410-memory-keys.js |
| memOp | 28959 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28979 | 1 | — | 0410-memory-keys.js |
| memRecall | 28988 | 3 | — | 0410-memory-keys.js |
| memAdd | 28993 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 29064 | 11 | — | 0420-what-is-new.js |
| NEWS_231 | 29075 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29089 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29106 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29111 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29128 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29138 | 5 | — | 0420-what-is-new.js |
| CARDS | 29145 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29154 | 5 | — | 0420-what-is-new.js |
| closeNews | 29161 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29162 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29206 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29229 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29230 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29233 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29244 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29246 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29274 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29280 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29288 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29293 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29302 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29352 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29354 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29370 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29380 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29390 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29398 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29400 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29421 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29443 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29461 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29470 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29487 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29490 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29496 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29505 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29515 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29526 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29551 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29555 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29562 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29583 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29584 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29598 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29604 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29610 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29625 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29729 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29736 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29764 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29770 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29779 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29786 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29793 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29799 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29804 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29809 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29810 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29811 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29820 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29825 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29836 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29843 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29867 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29870 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29887 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29918 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29928 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29933 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29936 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29939 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29943 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29954 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29973 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30195 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30212 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30214 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30222 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30226 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30233 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30242 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30249 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30256 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30279 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30280 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30284 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30296 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30310 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30372 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30405 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30492 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30505 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30542 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30544 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30546 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30549 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30556 | 1 | — | 0440-everyday-calculations.js |
| grown | 30559 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30561 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30640 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30642 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30681 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30688 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30690 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30691 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30693 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30693 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30695 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30697 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30700 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30704 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30704 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30706 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30707 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30708 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30710 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30712 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30725 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30729 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30730 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30734 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30793 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30803 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30813 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30911 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30985 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31034 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31111 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31155 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31165 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31225 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31232 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31234 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31254 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31255 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31256 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31258 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31261 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31262 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31308 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31323 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31327 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31333 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31339 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31386 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31402 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31404 | 5 | — | 0460-statistics-1.js |
| statNum | 31410 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31425 | 5 | — | 0460-statistics-1.js |
| statVal | 31434 | 4 | — | 0460-statistics-1.js |
| statPlain | 31446 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31457 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31469 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31481 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31494 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31501 | 4 | — | 0460-statistics-1.js |
| statMedian | 31511 | 1 | — | 0460-statistics-1.js |
| statSum | 31515 | 5 | — | 0460-statistics-1.js |
| statOne | 31521 | 17 | — | 0460-statistics-1.js |
| allSame | 31541 | 1 | — | 0460-statistics-1.js |
| statLine | 31544 | 17 | — | 0460-statistics-1.js |
| statR2 | 31563 | 10 | — | 0460-statistics-1.js |
| statModels | 31574 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31691 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31705 | 1 | — | 0460-statistics-1.js |
| notePut | 31706 | 1 | — | 0460-statistics-1.js |
| noteSum | 31707 | 1 | — | 0460-statistics-1.js |
| cellPut | 31710 | 1 | — | 0460-statistics-1.js |
| cellSum | 31711 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31712 | 21 | — | 0460-statistics-1.js |
| slipKey | 31761 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31763 | 155 | — | 0460-statistics-1.js |
| importDecode | 31935 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31953 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31974 | 7 | — | 0460-statistics-1.js |
| importParse | 31982 | 33 | — | 0460-statistics-1.js |
| importFailText | 32015 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32029 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32044 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32120 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32144 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32150 | 2 | — | 0460-statistics-1.js |
| noteWord | 32154 | 1 | — | 0460-statistics-1.js |
| noteUses | 32156 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32170 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 32883 | 9 | — | 0470-statistics-2.js |
| DISTS | 32893 | 7 | — | 0470-statistics-2.js |
| distCheck | 32902 | 7 | — | 0470-statistics-2.js |
| distPdf | 32910 | 14 | — | 0470-statistics-2.js |
| distMoments | 32945 | 7 | — | 0470-statistics-2.js |
| distRange | 32952 | 8 | — | 0470-statistics-2.js |
| distExpr | 32966 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32981 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33001 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33044 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33072 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33088 | 8 | — | 0470-statistics-2.js |
| tickNum | 33096 | 1 | — | 0470-statistics-2.js |
| binStep | 33100 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33111 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33113 | 1 | — | 0470-statistics-2.js |
| statsNow | 33119 | 1 | — | 0470-statistics-2.js |
| statsWith | 33126 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33138 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33161 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33175 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33929 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33935 | 5 | — | 0470-statistics-2.js |
| unitKind | 33953 | 1 | — | 0470-statistics-2.js |
| convUnits | 33956 | 1 | — | 0470-statistics-2.js |
| unitShort | 33958 | 1 | — | 0470-statistics-2.js |
| unitName | 33960 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33962 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33963 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33965 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33967 | 4 | — | 0470-statistics-2.js |
| plainText | 33977 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33979 | 6 | — | 0470-statistics-2.js |
| currencySign | 33986 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33993 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33999 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34001 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34004 | 1 | — | 0470-statistics-2.js |
| unitParts | 34006 | 13 | — | 0470-statistics-2.js |
| unitWords | 34020 | 1 | — | 0470-statistics-2.js |
| unitFind | 34022 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34044 | 33 | — | 0470-statistics-2.js |
| openConverter | 34079 | 5 | — | 0470-statistics-2.js |
| convertPane | 34091 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34098 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34560 | 6 | — | 0480-tools-1.js |
| toolTexts | 34571 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34584 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34593 | 4 | — | 0480-tools-1.js |
| toolMoment | 34602 | 1 | — | 0480-tools-1.js |
| toolCopy | 34603 | 1 | — | 0480-tools-1.js |
| toolKeep | 34604 | 1 | — | 0480-tools-1.js |
| toolMemo | 34606 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34607 | 1 | — | 0480-tools-1.js |
| itApi | 34608 | 8 | — | 0480-tools-1.js |
| loadCAD | 34617 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34623 | 4 | — | 0480-tools-1.js |
| cadApi | 34627 | 12 | — | 0480-tools-1.js |
| openCAD | 34639 | 4 | — | 0480-tools-1.js |
| pickCad | 34645 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34670 | 8 | — | 0480-tools-1.js |
| cadArrived | 34678 | 26 | — | 0480-tools-1.js |
| loadAR | 34705 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34708 | 4 | — | 0480-tools-1.js |
| arApi | 34714 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34721 | 3 | — | 0480-tools-1.js |
| loadTech | 34727 | 4 | — | 0480-tools-1.js |
| jsonOf | 34731 | 1 | — | 0480-tools-1.js |
| techApi | 34732 | 23 | — | 0480-tools-1.js |
| openTech | 34755 | 3 | — | 0480-tools-1.js |
| openToolLine | 34759 | 1 | — | 0480-tools-1.js |
| itKindOf | 34764 | 17 | — | 0480-tools-1.js |
| itWork | 34781 | 4 | — | 0480-tools-1.js |
| itPreview | 34786 | 8 | — | 0480-tools-1.js |
| itCommit | 34795 | 13 | — | 0480-tools-1.js |
| updateItBand | 34811 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34827 | 3 | — | 0480-tools-1.js |
| useTool | 34830 | 12 | — | 0480-tools-1.js |
| toolRow | 34842 | 5 | — | 0480-tools-1.js |
| openTools | 34848 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34916 | 2 | — | 0480-tools-1.js |
| PV | 34919 | 23 | — | 0480-tools-1.js |
| PHYS | 34944 | 146 | — | 0480-tools-1.js |
| typedSig | 35092 | 8 | — | 0480-tools-1.js |
| sigRound | 35104 | 17 | — | 0480-tools-1.js |
| unitShow | 35122 | 1 | — | 0480-tools-1.js |
| supNum | 35123 | 1 | — | 0480-tools-1.js |
| unitDim | 35126 | 8 | — | 0480-tools-1.js |
| closedExpr | 35137 | 1 | — | 0480-tools-1.js |
| physValue | 35138 | 16 | — | 0480-tools-1.js |
| physParse | 35155 | 6 | — | 0480-tools-1.js |
| physAsk | 35174 | 1 | — | 0480-tools-1.js |
| physGate | 35176 | 21 | — | 0480-tools-1.js |
| physSolve | 35197 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35249 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35446 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35447 | 1 | — | 0480-tools-1.js |
| prRng | 35450 | 5 | — | 0480-tools-1.js |
| prGcd | 35455 | 1 | — | 0480-tools-1.js |
| prQ | 35456 | 1 | — | 0480-tools-1.js |
| prQtext | 35457 | 1 | — | 0480-tools-1.js |
| prPoly | 35460 | 9 | — | 0480-tools-1.js |
| prMake | 35470 | 75 | — | 0480-tools-1.js |
| prSteps | 35546 | 1 | — | 0480-tools-1.js |
| prAsk | 35547 | 6 | — | 0480-tools-1.js |
| prAnswer | 35554 | 8 | — | 0480-tools-1.js |
| prParts | 35563 | 7 | — | 0480-tools-1.js |
| prJudge | 35571 | 23 | — | 0480-tools-1.js |
| prHint | 35595 | 11 | — | 0480-tools-1.js |
| prRedo | 35606 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35607 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35608 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35612 | 2 | — | 0480-tools-1.js |
| prIsIT | 35614 | 1 | — | 0480-tools-1.js |
| prSub | 35615 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35616 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35617 | 76 | — | 0480-tools-1.js |
| prAskIT | 35693 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35719 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35731 | 18 | — | 0480-tools-1.js |
| prHintIT | 35750 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35778 | 32 | — | 0480-tools-1.js |
| itGoName | 35926 | 6 | — | 0490-tools-2.js |
| itGo | 35932 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35937 | 23 | — | 0490-tools-2.js |
| openITIndex | 35960 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35974 | 13 | — | 0490-tools-2.js |
| prPrint | 35987 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35997 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36107 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36191 | 1 | — | 0490-tools-2.js |
| cardOf | 36200 | 1 | — | 0490-tools-2.js |
| levelName | 36201 | 1 | — | 0490-tools-2.js |
| openLearn | 36202 | 31 | — | 0490-tools-2.js |
| cardGraph | 36234 | 37 | — | 0490-tools-2.js |
| cardExample | 36275 | 18 | — | 0490-tools-2.js |
| cardSection | 36293 | 1 | — | 0490-tools-2.js |
| symLearned | 36310 | 1 | — | 0490-tools-2.js |
| symDictInto | 36311 | 25 | — | 0490-tools-2.js |
| symExample | 36340 | 7 | — | 0490-tools-2.js |
| symSlider | 36348 | 28 | — | 0490-tools-2.js |
| openSymCard | 36377 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36404 | 33 | — | 0490-tools-2.js |
| openCard | 36438 | 35 | — | 0490-tools-2.js |
| autoArgs | 36474 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36475 | 27 | — | 0490-tools-2.js |
| keyWhere | 36506 | 8 | — | 0490-tools-2.js |
| howShown | 36514 | 1 | — | 0490-tools-2.js |
| howGo | 36515 | 1 | — | 0490-tools-2.js |
| howRow | 36516 | 9 | — | 0490-tools-2.js |
| cardForLine | 36526 | 24 | — | 0490-tools-2.js |
| cardKeys | 36551 | 1 | — | 0490-tools-2.js |
| cardHow | 36556 | 7 | — | 0490-tools-2.js |
| lsE | 36564 | 1 | — | 0490-tools-2.js |
| lsS | 36565 | 1 | — | 0490-tools-2.js |
| ownText | 36567 | 1 | — | 0490-tools-2.js |
| lessonFill | 36578 | 10 | — | 0490-tools-2.js |
| prHow | 36590 | 1 | — | 0490-tools-2.js |
| unitSheet | 36593 | 10 | — | 0490-tools-2.js |
| newestLine | 36606 | 1 | — | 0490-tools-2.js |
| openToolId | 36607 | 1 | — | 0490-tools-2.js |
| open3dTry | 36616 | 7 | — | 0490-tools-2.js |
| needLine | 36623 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36624 | 36 | — | 0490-tools-2.js |
| openAppCard | 36660 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36679 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36684 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36692 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36704 | 8 | — | 0500-lists.js |
| openLists | 36712 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36736 | 2 | — | 0510-result-actions.js |
| copyActs | 36738 | 1 | — | 0510-result-actions.js |
| valueSheet | 36739 | 6 | — | 0510-result-actions.js |
| resultSheet | 36753 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36766 | 7 | — | 0510-result-actions.js |
| keepResult | 36781 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36791 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36967 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37175 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37217 | 1 | — | 0520-settings.js |
| updateChips | 37218 | 12 | — | 0520-settings.js |
| fitBar | 37238 | 6 | — | 0520-settings.js |
| fitEntry | 37263 | 28 | — | 0520-settings.js |
| fieldInSight | 37293 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37303 | 10 | — | 0520-settings.js |
| precisionOther | 37314 | 6 | — | 0520-settings.js |
| cycle | 37320 | 7 | — | 0520-settings.js |
| quickNow | 37331 | 1 | — | 0520-settings.js |
| quickSheet | 37332 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37354 | 6 | — | 0520-settings.js |
| saveSettings | 37365 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37383 | 5 | — | 0530-about.js |
| shareApp | 37389 | 6 | — | 0530-about.js |
| sendFeedback | 37397 | 9 | — | 0530-about.js |
| openAbout | 37406 | 53 | — | 0530-about.js |
| loadLicenses | 37460 | 10 | — | 0530-about.js |
| openLicenses | 37470 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37499 | 1 | — | 0540-pro.js |
| proPrompt | 37505 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37542 | 5 | — | 0540-pro.js |
| openTerms | 37550 | 1 | — | 0540-pro.js |
| cautionLine | 37556 | 4 | — | 0540-pro.js |
| joinSentences | 37561 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37566 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37578 | 1 | — | 0540-pro.js |
| PRO_LINE | 37580 | 24 | — | 0540-pro.js |
| PRO_INFO | 37605 | 32 | — | 0540-pro.js |
| proFeatures | 37641 | 7 | — | 0540-pro.js |
| proIco | 37671 | 6 | — | 0540-pro.js |
| freeFeatures | 37678 | 6 | — | 0540-pro.js |
| openPro | 37684 | 7 | — | 0540-pro.js |
| proStrip | 37695 | 18 | — | 0540-pro.js |
| fillPro | 37713 | 78 | — | 0540-pro.js |
| buyPro | 37791 | 4 | — | 0540-pro.js |
| restorePro | 37795 | 5 | — | 0540-pro.js |
| proChanged | 37801 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37817 | 30 | — | 0550-export.js |
| plainNumber | 37852 | 4 | — | 0550-export.js |
| clearHistImport | 37864 | 4 | histImport | 0550-export.js |
| importHistory | 37868 | 6 | histImport | 0550-export.js |
| csvContext | 37889 | 6 | — | 0550-export.js |
| readContext | 37895 | 13 | — | 0550-export.js |
| mapSnapshot | 37908 | 1 | — | 0550-export.js |
| fitFormOk | 37913 | 1 | — | 0550-export.js |
| histArith | 37914 | 1 | — | 0550-export.js |
| histValueOk | 37915 | 1 | — | 0550-export.js |
| saysExact | 37918 | 1 | — | 0550-export.js |
| keptValueOk | 37919 | 1 | — | 0550-export.js |
| histDec | 37927 | 1 | — | 0550-export.js |
| histKindCell | 37935 | 1 | — | 0550-export.js |
| histValueCell | 37943 | 1 | — | 0550-export.js |
| histSolFits | 37946 | 9 | — | 0550-export.js |
| histValueFits | 37958 | 21 | — | 0550-export.js |
| histToolFromFile | 37983 | 15 | — | 0550-export.js |
| exprForm | 38002 | 1 | — | 0550-export.js |
| histKeyExpr | 38003 | 1 | — | 0550-export.js |
| histFromComma | 38005 | 7 | — | 0550-export.js |
| histFromFile | 38016 | 6 | — | 0550-export.js |
| histExprFromFile | 38025 | 4 | — | 0550-export.js |
| histMinute | 38031 | 1 | — | 0550-export.js |
| histFileSame | 38044 | 23 | — | 0550-export.js |
| histAnswerKey | 38070 | 6 | — | 0550-export.js |
| histSameLine | 38079 | 2 | — | 0550-export.js |
| renumberRead | 38085 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38100 | 6 | — | 0550-export.js |
| parseHistoryFile | 38107 | 98 | — | 0550-export.js |
| histCsvKey | 38230 | 1 | — | 0550-export.js |
| readHistoryFile | 38239 | 85 | histPinned | 0550-export.js |
| historyFileText | 38328 | 1 | — | 0550-export.js |
| exportHistory | 38331 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38355 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38360 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38368 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38378 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38384 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38393 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38411 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38441 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38464 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38476 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38487 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38525 | 7 | — | 0570-back-pause.js |
| resetKeys | 38536 | 5 | — | 0570-back-pause.js |
| resetSheet | 38541 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38566 | 12 | — | 0570-back-pause.js |
| undoReady | 38580 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38584 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38586 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38589 | 7 | — | 0570-back-pause.js |
| resetAll | 38596 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38626 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38635 | 23 | — | 0570-back-pause.js |
| defsOf | 38658 | 1 | — | 0570-back-pause.js |
| namesGone | 38660 | 10 | — | 0570-back-pause.js |
| putBackLater | 38673 | 7 | — | 0570-back-pause.js |
| lostSheet | 38682 | 10 | — | 0570-back-pause.js |
| resetUndo | 38692 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38753 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38762 | 4 | — | 0570-back-pause.js |
| plainObj | 38766 | 1 | — | 0570-back-pause.js |
| keptInner | 38768 | 1 | — | 0570-back-pause.js |
| nameOk | 38770 | 1 | — | 0570-back-pause.js |
| textOk | 38771 | 1 | — | 0570-back-pause.js |
| defVarOk | 38772 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38773 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38776 | 2 | — | 0570-back-pause.js |
| backupValue | 38779 | 57 | — | 0570-back-pause.js |
| backupCheck | 38839 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38888 | 4 | — | 0570-back-pause.js |
| utf8Size | 38913 | 10 | — | 0570-back-pause.js |
| megabytes | 38923 | 1 | — | 0570-back-pause.js |
| groupedInt | 38924 | 1 | — | 0570-back-pause.js |
| backupOver | 38926 | 35 | — | 0570-back-pause.js |
| backupData | 38962 | 24 | — | 0570-back-pause.js |
| backupExport | 38986 | 31 | — | 0570-back-pause.js |
| backupSaved | 39018 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39032 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39050 | 13 | — | 0570-back-pause.js |
| backupArrived | 39064 | 7 | — | 0570-back-pause.js |
| backupSheet | 39072 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39102 | 1 | — | 0570-back-pause.js |
| defineEach | 39104 | 13 | — | 0570-back-pause.js |
| backupApply | 39117 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39168 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39169 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39202 | 3 | — | 0580-boot.js |
| activeSkin | 39205 | 1 | — | 0580-boot.js |
| skinFace | 39207 | 6 | — | 0580-boot.js |
| openSettingAt | 39214 | 8 | — | 0580-boot.js |
| openThemes | 39223 | 5 | — | 0580-boot.js |
| closeSkinTip | 39233 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39234 | 21 | skinTip | 0580-boot.js |
| tellBars | 39258 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39268 | 7 | — | 0580-boot.js |
| addKeyHint | 39276 | 4 | — | 0580-boot.js |
| syncKeyHints | 39280 | 6 | — | 0580-boot.js |
| fitKeyHints | 39288 | 13 | — | 0580-boot.js |
| applyTheme | 39302 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39333 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39358 | 19 | — | 0580-boot.js |
| chooseLanguage | 39380 | 5 | — | 0580-boot.js |
| langAutoLabel | 39386 | 5 | — | 0580-boot.js |
| langAutoNote | 39391 | 1 | — | 0580-boot.js |
| setLanguage | 39392 | 27 | — | 0580-boot.js |
| laterScript | 39448 | 23 | — | 0580-boot.js |
| holdTaps | 39473 | 18 | — | 0580-boot.js |
| readKatex | 39492 | 19 | — | 0580-boot.js |
| afterStart | 39512 | 1 | — | 0580-boot.js |
| boot | 39513 | 34 | — | 0580-boot.js |
| startEngine | 39549 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39551 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39596 | 7 | — | 0580-boot.js |
