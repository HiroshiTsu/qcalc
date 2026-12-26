# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,554、ページの関数の一番上の関数 1,754、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24288 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32318 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31345 | 673 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25704 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5518 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24032 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33205 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 29161 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 27146 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 14383 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35992 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17740 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26359 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23117 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9403 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34296 | 189 | tools | 0480-tools-1.js |
| build3d | 20425 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22110 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21195 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17963 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22909 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11824 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30945 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27515 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17219 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 34035 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17483 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18527 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4947 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15086 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11993 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1818 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2813 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29398 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1640 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11145 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1825 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27696 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8519 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27809 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31218 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1822 | 57 | 2 | keepLine, releaseKept |
| histSel | 1800 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1827 | 8 | 2 | liveCell, liveCellOff |
| page | 2109 | 7 | 2 | setPage, settingsChanged |
| sugData | 13135 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1802 | 5 | 2 | memAdd, memOp |
| backupTip | 38181 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1800 | 4 | 2 | closeNews, showNews |
| fromBand | 1828 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5447 | 4 | 2 | commit, commitWork |
| ansLater | 564 | 3 | 2 | ansAgain, ansBack |
| committing | 5447 | 3 | 2 | commit, commitWork |
| skinTip | 38246 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1800 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1827 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1898 | 2 | 2 | autoFold, foldKeys |
| refitT | 813 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 894 | 1 | 2 | openSettings, saveSettings |
| livePending | 1826 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5447 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12482 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13135 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36884 | 1 | 2 | clearHistImport, importHistory |
| S | 862 | 81 | 1 | openSettings |
| NF | 926 | 44 | 1 | applyNumFmt |
| commaMode | 926 | 33 | 1 | applyNumFmt |
| engineReady | 3524 | 11 | 1 | startEngine |
| ansNos | 1658 | 10 | 1 | setAnsNos |
| PRO | 1203 | 6 | 1 | proChanged |
| keysFolded | 2362 | 6 | 1 | foldKeys |
| rpnKeys | 2273 | 5 | 1 | buildKeypad |
| dualKeys | 2318 | 5 | 1 | applyDualKeys |
| histTouching | 1841 | 4 | 1 | histTouchEnd |
| digitsSeen | 28587 | 4 | 1 | digitsMark |
| histReveal | 1831 | 3 | 1 | revealHistLine |
| pinch | 1958 | 3 | 1 | bindPinch |
| engineName | 36398 | 3 | 1 | startEngine |
| ansFromPage | 574 | 2 | 1 | setAnsFromPage |
| liveRes | 1826 | 2 | 1 | showPreview |
| progEl | 2490 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3524 | 2 | 1 | exprChanged |
| busyTimer | 5447 | 2 | 1 | commitWork |
| flashTimer | 5811 | 2 | 1 | flashRecorded |
| iRad | 15492 | 2 | 1 | computeCurveSolid |
| heldTimer | 378 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 580 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 791 | 1 | — | 0040-settings.js |
| clampText | 792 | 1 | — | 0040-settings.js |
| textFactor | 793 | 1 | — | 0040-settings.js |
| textScale | 794 | 1 | — | 0040-settings.js |
| histScale | 795 | 1 | — | 0040-settings.js |
| wrapMode | 803 | 1 | — | 0040-settings.js |
| wrapChars | 804 | 1 | — | 0040-settings.js |
| applyWrap | 805 | 5 | — | 0040-settings.js |
| applyTextSize | 814 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 830 | 5 | refitT | 0040-settings.js |
| setTextFactor | 837 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 908 | 4 | — | 0050-number-format.js |
| localeFormat | 915 | 11 | — | 0050-number-format.js |
| groupLike | 933 | 14 | — | 0050-number-format.js |
| applyNumFmt | 948 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 980 | 14 | — | 0050-number-format.js |
| isDigit | 994 | 1 | — | 0050-number-format.js |
| ungroupDots | 1000 | 5 | — | 0050-number-format.js |
| unApart | 1008 | 1 | — | 0050-number-format.js |
| toInternal | 1009 | 12 | — | 0050-number-format.js |
| basedPoint | 1022 | 1 | — | 0050-number-format.js |
| toDisplay | 1027 | 1 | — | 0050-number-format.js |
| answerDisplay | 1029 | 1 | — | 0050-number-format.js |
| withSigns | 1030 | 7 | — | 0050-number-format.js |
| displayed | 1037 | 8 | — | 0050-number-format.js |
| mathSource | 1062 | 13 | — | 0050-number-format.js |
| commaMath | 1076 | 17 | — | 0050-number-format.js |
| decSign | 1094 | 1 | — | 0050-number-format.js |
| digitSpaces | 1106 | 27 | — | 0050-number-format.js |
| groupedRun | 1136 | 11 | — | 0050-number-format.js |
| barsProblem | 1150 | 5 | — | 0050-number-format.js |
| formatProblem | 1156 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1204 | 8 | — | 0060-pro.js |
| proOffered | 1212 | 1 | — | 0060-pro.js |
| hasPro | 1213 | 1 | — | 0060-pro.js |
| proGate | 1284 | 6 | — | 0060-pro.js |
| maxPrecision | 1290 | 1 | — | 0060-pro.js |
| try3dLeft | 1300 | 4 | — | 0060-pro.js |
| can3d | 1304 | 1 | — | 0060-pro.js |
| may3d | 1306 | 1 | — | 0060-pro.js |
| open3dOk | 1308 | 6 | — | 0060-pro.js |
| startTry3d | 1314 | 6 | — | 0060-pro.js |
| endTry3d | 1321 | 7 | — | 0060-pro.js |
| showTry3d | 1328 | 1 | — | 0060-pro.js |
| trycadLeft | 1333 | 1 | — | 0060-pro.js |
| trycadMark | 1337 | 1 | — | 0060-pro.js |
| trycadWasOn | 1338 | 1 | — | 0060-pro.js |
| cadOk | 1339 | 12 | — | 0060-pro.js |
| endTrycad | 1351 | 6 | — | 0060-pro.js |
| left3d | 1359 | 6 | — | 0060-pro.js |
| reviewApi | 1389 | 4 | — | 0060-pro.js |
| reviewRec | 1393 | 1 | — | 0060-pro.js |
| installTime | 1401 | 6 | — | 0060-pro.js |
| reviewWhy | 1408 | 22 | — | 0060-pro.js |
| reviewMoment | 1431 | 6 | — | 0060-pro.js |
| askReview | 1437 | 6 | — | 0060-pro.js |
| reviewNote | 1443 | 1 | — | 0060-pro.js |
| noteUse | 1449 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1454 | 9 | — | 0060-pro.js |
| reviewDone | 1464 | 7 | — | 0060-pro.js |
| decimalsOnly | 1478 | 1 | — | 0060-pro.js |
| optsFor | 1479 | 4 | — | 0060-pro.js |
| addNotes | 1486 | 4 | — | 0060-pro.js |
| exactBeside | 1493 | 4 | — | 0060-pro.js |
| plainerForms | 1497 | 18 | — | 0060-pro.js |
| engineOpts | 1515 | 7 | — | 0060-pro.js |
| timeLimit | 1545 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1563 | 14 | — | 0070-history.js |
| histLineCheck | 1605 | 16 | — | 0070-history.js |
| validAnsNo | 1621 | 1 | — | 0070-history.js |
| histNoOf | 1639 | 1 | — | 0070-history.js |
| numberLines | 1642 | 6 | histNo | 0070-history.js |
| ansSkip | 1657 | 1 | — | 0070-history.js |
| setAnsNos | 1666 | 4 | ansNos | 0070-history.js |
| ansOf | 1672 | 13 | — | 0070-history.js |
| ansFollowHistory | 1687 | 9 | — | 0070-history.js |
| ansOfNow | 1697 | 7 | — | 0070-history.js |
| keepAsAns | 1706 | 15 | — | 0070-history.js |
| ansAgain | 1721 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1744 | 6 | — | 0070-history.js |
| ansNowAt | 1751 | 6 | — | 0070-history.js |
| toAsk | 1772 | 1 | — | 0070-history.js |
| askUses | 1773 | 16 | — | 0070-history.js |
| saveHistoryNow | 1790 | 1 | — | 0070-history.js |
| trimHistory | 1793 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1852 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1858 | 1 | — | 0080-elements-1.js |
| histUser | 1859 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1860 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1886 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1901 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1912 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1934 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1940 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1959 | 1 | — | 0080-elements-1.js |
| pinchApply | 1962 | 9 | — | 0080-elements-1.js |
| freezeLong | 1975 | 9 | — | 0080-elements-1.js |
| thawLong | 1984 | 1 | — | 0080-elements-1.js |
| bindPinch | 1985 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2095 | 1 | — | 0080-elements-1.js |
| makeKey | 2134 | 46 | — | 0080-elements-1.js |
| bindPress | 2183 | 25 | — | 0080-elements-1.js |
| openVarPop | 2211 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2223 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2229 | 1 | — | 0080-elements-1.js |
| symPage | 2233 | 23 | — | 0080-elements-1.js |
| symFields | 2257 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2274 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2320 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2343 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2344 | 12 | — | 0080-elements-1.js |
| foldKeys | 2363 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2379 | 35 | — | 0080-elements-1.js |
| setPage | 2414 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2427 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2440 | 9 | — | 0080-elements-1.js |
| progOn | 2460 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2461 | 4 | — | 0080-elements-1.js |
| progType | 2466 | 7 | — | 0080-elements-1.js |
| progInt | 2474 | 5 | — | 0080-elements-1.js |
| progParts | 2479 | 11 | — | 0080-elements-1.js |
| progBand | 2491 | 10 | progEl | 0080-elements-1.js |
| progSave | 2501 | 1 | — | 0080-elements-1.js |
| rpnClean | 2517 | 10 | — | 0080-elements-1.js |
| rpnItem | 2528 | 8 | — | 0080-elements-1.js |
| rpnLine | 2537 | 1 | — | 0080-elements-1.js |
| rpnFill | 2539 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2546 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2553 | 1 | — | 0080-elements-1.js |
| rpnSave | 2555 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2556 | 1 | — | 0080-elements-1.js |
| rpnKey | 2560 | 7 | — | 0080-elements-1.js |
| rpnArg | 2570 | 14 | — | 0080-elements-1.js |
| rpnWork | 2587 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2597 | 1 | — | 0080-elements-1.js |
| rpnTake | 2598 | 16 | — | 0080-elements-1.js |
| rpnOp | 2614 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2639 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2650 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2661 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2667 | 7 | — | 0080-elements-1.js |
| rpnShown | 2678 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2691 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2720 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2723 | 6 | — | 0080-elements-1.js |
| progRefresh | 2730 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2735 | 37 | — | 0080-elements-1.js |
| offerUndo | 2781 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2786 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2804 | 6 | — | 0080-elements-1.js |
| nfOpts | 2814 | 1 | — | 0080-elements-1.js |
| tgt | 2818 | 1 | — | 0080-elements-1.js |
| boxed | 2818 | 1 | — | 0080-elements-1.js |
| targetChanged | 2821 | 1 | — | 0080-elements-1.js |
| boxSelected | 2823 | 1 | — | 0080-elements-1.js |
| insert | 2826 | 34 | — | 0080-elements-1.js |
| naturalKey | 2865 | 17 | — | 0080-elements-1.js |
| naturalMove | 2884 | 11 | — | 0080-elements-1.js |
| mlOn | 2903 | 1 | — | 0080-elements-1.js |
| mlSetup | 2914 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2945 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2947 | 1 | — | 0080-elements-1.js |
| mlFromField | 2951 | 22 | — | 0080-elements-1.js |
| mlPlain | 2973 | 5 | — | 0080-elements-1.js |
| mlChanged | 2980 | 9 | — | 0080-elements-1.js |
| mlText | 2989 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2990 | 2 | — | 0080-elements-1.js |
| mlWords | 2993 | 5 | — | 0080-elements-1.js |
| mlInsert | 2999 | 14 | — | 0080-elements-1.js |
| mlAction | 3014 | 8 | — | 0080-elements-1.js |
| action | 3022 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3112 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3231 | 14 | — | 0080-elements-1.js |
| autosize | 3245 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3267 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3274 | 15 | — | 0080-elements-1.js |
| revealX | 3289 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3312 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3347 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3348 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3384 | 1 | — | 0086-key-modes.js |
| kmParen | 3386 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3392 | 5 | — | 0086-key-modes.js |
| kmBuild | 3397 | 12 | — | 0086-key-modes.js |
| kmTitle | 3409 | 1 | — | 0086-key-modes.js |
| kmChoose | 3410 | 5 | — | 0086-key-modes.js |
| kmSet | 3415 | 4 | — | 0086-key-modes.js |
| kmSync | 3420 | 22 | — | 0086-key-modes.js |
| kmLeave | 3443 | 1 | — | 0086-key-modes.js |
| focusExpr | 3444 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3458 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3477 | 9 | — | 0090-elements-2.js |
| givenExpr | 3493 | 21 | — | 0090-elements-2.js |
| normalizeField | 3514 | 7 | — | 0090-elements-2.js |
| noteField | 3531 | 9 | — | 0090-elements-2.js |
| stepField | 3540 | 13 | — | 0090-elements-2.js |
| syncTyping | 3555 | 1 | — | 0090-elements-2.js |
| exprChanged | 3556 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3577 | 1 | — | 0090-elements-2.js |
| asRead | 3578 | 1 | — | 0090-elements-2.js |
| treeProblem | 3580 | 22 | — | 0090-elements-2.js |
| isOpen | 3603 | 1 | — | 0090-elements-2.js |
| updateMathView | 3607 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3640 | 9 | — | 0090-elements-2.js |
| mathMarks | 3652 | 9 | — | 0090-elements-2.js |
| naturalSource | 3665 | 8 | — | 0090-elements-2.js |
| revealAt | 3673 | 10 | — | 0090-elements-2.js |
| revealIn | 3684 | 5 | — | 0090-elements-2.js |
| inputNotes | 3734 | 70 | — | 0090-elements-2.js |
| withNotes | 3806 | 10 | — | 0090-elements-2.js |
| previewFor | 3818 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3843 | 9 | — | 0090-elements-2.js |
| previewRefs | 3855 | 9 | — | 0090-elements-2.js |
| runPreview | 3864 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3901 | 16 | — | 0090-elements-2.js |
| resultOf | 3919 | 1 | — | 0090-elements-2.js |
| shownText | 3920 | 6 | — | 0090-elements-2.js |
| displayResult | 3926 | 6 | — | 0090-elements-2.js |
| copyResultText | 3934 | 5 | — | 0090-elements-2.js |
| latexOf | 3942 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3976 | 20 | — | 0090-elements-2.js |
| ungroupText | 3998 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4004 | 4 | — | 0090-elements-2.js |
| resultText | 4008 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4019 | 40 | — | 0090-elements-2.js |
| supText | 4072 | 1 | — | 0090-elements-2.js |
| topApprox | 4074 | 13 | — | 0090-elements-2.js |
| resultLines | 4088 | 7 | — | 0090-elements-2.js |
| hasUnits | 4096 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4102 | 7 | — | 0090-elements-2.js |
| numberNodes | 4112 | 41 | — | 0090-elements-2.js |
| plainInto | 4154 | 14 | — | 0090-elements-2.js |
| groupText | 4174 | 14 | — | 0090-elements-2.js |
| mathWords | 4192 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4256 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4287 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4324 | 7 | — | 0090-elements-2.js |
| showResult | 4331 | 20 | — | 0090-elements-2.js |
| showReply | 4351 | 1 | — | 0090-elements-2.js |
| fitLines | 4354 | 33 | — | 0090-elements-2.js |
| isMathWord | 4390 | 1 | — | 0090-elements-2.js |
| mathResult | 4393 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4604 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4605 | 6 | — | 0090-elements-2.js |
| argName | 4691 | 8 | — | 0090-elements-2.js |
| argNames | 4699 | 1 | — | 0090-elements-2.js |
| kindText | 4700 | 7 | — | 0090-elements-2.js |
| localMessage | 4709 | 16 | — | 0090-elements-2.js |
| sayable | 4733 | 1 | — | 0090-elements-2.js |
| POLE | 4734 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4735 | 1 | — | 0090-elements-2.js |
| typedCall | 4737 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4741 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4752 | 1 | — | 0100-giac-1.js |
| casKind | 4756 | 4 | — | 0100-giac-1.js |
| lateReply | 4760 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4762 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4775 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4776 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4786 | 7 | — | 0100-giac-1.js |
| casHint | 4794 | 13 | — | 0100-giac-1.js |
| casLoad | 4810 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4814 | 9 | — | 0100-giac-1.js |
| casFailText | 4825 | 1 | — | 0100-giac-1.js |
| casPlain | 4832 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4833 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4838 | 6 | — | 0100-giac-1.js |
| casChecks | 4847 | 1 | — | 0100-giac-1.js |
| casSame | 4848 | 1 | — | 0100-giac-1.js |
| casClose | 4848 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4849 | 1 | — | 0100-giac-1.js |
| casCheck | 4849 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4856 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4886 | 21 | — | 0100-giac-1.js |
| casAngled | 4912 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4918 | 16 | — | 0100-giac-1.js |
| casSigned | 4937 | 9 | — | 0100-giac-1.js |
| casTry | 4947 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5095 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5118 | 64 | — | 0100-giac-1.js |
| whyNone | 5183 | 6 | — | 0100-giac-1.js |
| topArgs | 5190 | 10 | — | 0100-giac-1.js |
| orderNote | 5202 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5205 | 1 | — | 0100-giac-1.js |
| engineForm | 5206 | 1 | — | 0100-giac-1.js |
| exactAgain | 5217 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5228 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5266 | 15 | — | 0100-giac-1.js |
| quantityName | 5281 | 1 | — | 0100-giac-1.js |
| dimText | 5283 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5295 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5300 | 25 | — | 0100-giac-1.js |
| showPreview | 5333 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5345 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5346 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5347 | 36 | — | 0100-giac-1.js |
| inchHint | 5386 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5400 | 1 | — | 0100-giac-1.js |
| symbolNote | 5403 | 21 | — | 0100-giac-1.js |
| inNote | 5425 | 4 | — | 0100-giac-1.js |
| inchNote | 5429 | 10 | — | 0100-giac-1.js |
| cutMessage | 5440 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5462 | 1 | — | 0100-giac-1.js |
| fieldStep | 5463 | 1 | — | 0100-giac-1.js |
| later | 5464 | 1 | — | 0100-giac-1.js |
| waits | 5465 | 1 | — | 0100-giac-1.js |
| commit | 5486 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5505 | 7 | — | 0100-giac-1.js |
| exactCame | 5515 | 3 | — | 0100-giac-1.js |
| commitWork | 5518 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5803 | 1 | — | 0100-giac-1.js |
| keptStale | 5804 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5808 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5812 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5822 | 12 | — | 0100-giac-1.js |
| keepLine | 5834 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5875 | 20 | — | 0100-giac-1.js |
| releaseKept | 5897 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5929 | 1 | — | 0100-giac-1.js |
| keptCut | 5936 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5987 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6012 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6040 | 16 | — | 0100-giac-1.js |
| definitionMade | 6056 | 27 | — | 0100-giac-1.js |
| setInput | 6083 | 12 | — | 0100-giac-1.js |
| hasAns | 6101 | 1 | — | 0110-giac-2.js |
| ansResolved | 6102 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6123 | 7 | — | 0110-giac-2.js |
| announce | 6155 | 7 | — | 0110-giac-2.js |
| formBoxes | 6188 | 1 | — | 0110-giac-2.js |
| cfRow | 6190 | 1 | — | 0110-giac-2.js |
| cfCol | 6191 | 1 | — | 0110-giac-2.js |
| cfOp | 6192 | 1 | — | 0110-giac-2.js |
| cfBig | 6193 | 1 | — | 0110-giac-2.js |
| cfT | 6194 | 1 | — | 0110-giac-2.js |
| cfLbl | 6195 | 1 | — | 0110-giac-2.js |
| textWidth | 6295 | 1 | — | 0110-giac-2.js |
| cfTeX | 6297 | 1 | — | 0110-giac-2.js |
| renderTeX | 6298 | 4 | — | 0110-giac-2.js |
| scanBox | 6306 | 11 | — | 0110-giac-2.js |
| boxText | 6318 | 5 | — | 0110-giac-2.js |
| asUnknown | 6326 | 5 | — | 0110-giac-2.js |
| formUnknown | 6334 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6336 | 9 | — | 0110-giac-2.js |
| formVar | 6346 | 5 | — | 0110-giac-2.js |
| formValue | 6351 | 10 | — | 0110-giac-2.js |
| eqNames | 6362 | 4 | — | 0110-giac-2.js |
| countEq | 6366 | 1 | — | 0110-giac-2.js |
| formProblems | 6368 | 36 | — | 0110-giac-2.js |
| formMissing | 6405 | 9 | — | 0110-giac-2.js |
| openForm | 6415 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6538 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6600 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6624 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6674 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6678 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6713 | 7 | — | 0110-giac-2.js |
| showCellPos | 6720 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6725 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6754 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6764 | 1 | — | 0110-giac-2.js |
| buildEquations | 6765 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6799 | 2 | — | 0110-giac-2.js |
| removeEquation | 6801 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6812 | 6 | — | 0110-giac-2.js |
| eqSide | 6819 | 5 | — | 0110-giac-2.js |
| solveExpr | 6824 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6838 | 4 | — | 0110-giac-2.js |
| closeForm | 6842 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6854 | 4 | — | 0110-giac-2.js |
| focusBox | 6861 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6870 | 11 | — | 0110-giac-2.js |
| formEnter | 6884 | 17 | — | 0110-giac-2.js |
| formChanged | 6901 | 68 | — | 0110-giac-2.js |
| revealResult | 6973 | 14 | — | 0110-giac-2.js |
| formInsert | 6988 | 17 | — | 0110-giac-2.js |
| formCalculate | 7005 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7038 | 8 | — | 0110-giac-2.js |
| formRestore | 7046 | 8 | — | 0110-giac-2.js |
| formRemember | 7055 | 19 | — | 0110-giac-2.js |
| keepDraft | 7077 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7082 | 5 | — | 0110-giac-2.js |
| formStep | 7088 | 14 | — | 0110-giac-2.js |
| formClear | 7102 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7113 | 23 | — | 0110-giac-2.js |
| matrixCells | 7137 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7147 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7160 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7177 | 11 | — | 0110-giac-2.js |
| pasteValue | 7190 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7198 | 10 | — | 0110-giac-2.js |
| pastedValues | 7209 | 12 | — | 0110-giac-2.js |
| pasteText | 7223 | 6 | — | 0110-giac-2.js |
| clipApi | 7232 | 1 | — | 0110-giac-2.js |
| clipShow | 7235 | 4 | — | 0110-giac-2.js |
| clipLook | 7239 | 8 | — | 0110-giac-2.js |
| clipPaste | 7247 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7260 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7327 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7336 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7365 | 27 | — | 0110-giac-2.js |
| parseBlock | 7392 | 17 | — | 0110-giac-2.js |
| formPaste | 7409 | 42 | — | 0110-giac-2.js |
| splitTop | 7453 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7464 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7507 | 9 | — | 0110-giac-2.js |
| hasX | 7522 | 1 | — | 0110-giac-2.js |
| r6 | 7523 | 1 | — | 0110-giac-2.js |
| eqVars | 7524 | 4 | — | 0110-giac-2.js |
| formGraphable | 7528 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7548 | 12 | — | 0110-giac-2.js |
| around | 7560 | 1 | — | 0110-giac-2.js |
| pairText | 7561 | 1 | — | 0110-giac-2.js |
| formGraph | 7562 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7646 | 11 | — | 0120-giac-3.js |
| plotSystem | 7658 | 15 | — | 0120-giac-3.js |
| matrixRows | 7684 | 15 | — | 0120-giac-3.js |
| graphRoute | 7699 | 39 | — | 0120-giac-3.js |
| graphOf | 7738 | 23 | — | 0120-giac-3.js |
| graphLabel | 7762 | 2 | — | 0120-giac-3.js |
| plottable | 7769 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7778 | 1 | — | 0120-giac-3.js |
| beforeClose | 7780 | 4 | — | 0120-giac-3.js |
| selectBox | 7786 | 17 | — | 0120-giac-3.js |
| firstPart | 7805 | 1 | — | 0120-giac-3.js |
| referenceParts | 7819 | 1 | — | 0120-giac-3.js |
| referenceText | 7820 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7821 | 1 | — | 0120-giac-3.js |
| lineRefs | 7823 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7824 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7851 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7873 | 1 | — | 0120-giac-3.js |
| refsPut | 7875 | 22 | — | 0120-giac-3.js |
| putAns | 7901 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7912 | 1 | — | 0120-giac-3.js |
| isOwnName | 7923 | 1 | — | 0120-giac-3.js |
| ansApart | 7924 | 1 | — | 0120-giac-3.js |
| ansFixed | 7925 | 12 | — | 0120-giac-3.js |
| ansNot | 7937 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7951 | 1 | — | 0120-giac-3.js |
| hasConstant | 7984 | 4 | — | 0120-giac-3.js |
| rowValue | 7989 | 9 | — | 0120-giac-3.js |
| insertText | 8002 | 1 | — | 0120-giac-3.js |
| wrapValue | 8003 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8006 | 7 | — | 0120-giac-3.js |
| roundHowText | 8014 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8020 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8026 | 1 | — | 0120-giac-3.js |
| sureZeros | 8031 | 5 | — | 0120-giac-3.js |
| farFrom | 8037 | 8 | — | 0120-giac-3.js |
| halfUlp | 8046 | 1 | — | 0120-giac-3.js |
| keptValue | 8054 | 10 | — | 0120-giac-3.js |
| applyUnc | 8066 | 1 | — | 0120-giac-3.js |
| settlePM | 8071 | 1 | — | 0120-giac-3.js |
| settleUnc | 8076 | 23 | — | 0120-giac-3.js |
| pmRight | 8116 | 1 | — | 0120-giac-3.js |
| lossKind | 8117 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8132 | 1 | — | 0120-giac-3.js |
| lossFound | 8136 | 18 | — | 0120-giac-3.js |
| settleLoss | 8156 | 35 | — | 0120-giac-3.js |
| lossPreview | 8193 | 6 | — | 0120-giac-3.js |
| decParts | 8201 | 1 | — | 0120-giac-3.js |
| sigDigits | 8203 | 1 | — | 0120-giac-3.js |
| roundSig | 8205 | 1 | — | 0120-giac-3.js |
| decAgree | 8207 | 1 | — | 0120-giac-3.js |
| curPrecision | 8209 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8213 | 1 | — | 0120-giac-3.js |
| ansBack | 8229 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8247 | 1 | — | 0120-giac-3.js |
| bigGet | 8253 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8256 | 1 | — | 0120-giac-3.js |
| bigTried | 8257 | 1 | — | 0120-giac-3.js |
| hpGet | 8258 | 1 | — | 0120-giac-3.js |
| selUnc | 8262 | 5 | — | 0120-giac-3.js |
| lineUsable | 8268 | 1 | — | 0120-giac-3.js |
| refApprox | 8270 | 7 | — | 0120-giac-3.js |
| refineRefs | 8281 | 36 | — | 0120-giac-3.js |
| askExact | 8323 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8331 | 10 | — | 0120-giac-3.js |
| knowSure | 8343 | 26 | — | 0120-giac-3.js |
| sureRefs | 8370 | 6 | — | 0120-giac-3.js |
| lineAgain | 8381 | 1 | — | 0120-giac-3.js |
| ungrouped | 8382 | 1 | — | 0120-giac-3.js |
| bigExact | 8383 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8424 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8436 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8442 | 4 | — | 0120-giac-3.js |
| insertResult | 8447 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8486 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8495 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8497 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8503 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8504 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8512 | 1 | — | 0120-giac-3.js |
| renderHistory | 8520 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8559 | 4 | — | 0120-giac-3.js |
| drawOlder | 8563 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8578 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8582 | 12 | — | 0120-giac-3.js |
| historyItem | 8595 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8658 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8684 | 16 | — | 0120-giac-3.js |
| oneItems | 8707 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8708 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8709 | 11 | — | 0120-giac-3.js |
| oneLines | 8720 | 14 | — | 0120-giac-3.js |
| edgeFade | 8736 | 6 | — | 0120-giac-3.js |
| fadeSel | 8746 | 1 | — | 0120-giac-3.js |
| fadesIn | 8747 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8760 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8772 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8803 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8855 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8856 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8864 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8899 | 1 | — | 0120-giac-3.js |
| historyMenu | 8900 | 93 | — | 0120-giac-3.js |
| functionOfX | 8996 | 8 | — | 0120-giac-3.js |
| outerParens | 9005 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9024 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9083 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9093 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9103 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9116 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9121 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9133 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9135 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9148 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9151 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9171 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9177 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9178 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9185 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9215 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9216 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9220 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9238 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9356 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9403 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9594 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9656 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9691 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9712 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10826 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10840 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10843 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10849 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10850 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10867 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10871 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10872 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10884 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10894 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10956 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10996 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11129 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11171 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11178 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11179 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11191 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11192 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11193 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11194 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11200 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11226 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11237 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11251 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11319 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11361 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11370 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11379 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11388 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11398 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11414 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11422 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11428 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11444 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11449 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11461 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11462 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11464 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11467 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11473 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11486 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11487 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11489 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11496 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11514 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11525 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11530 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11544 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11560 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11567 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11575 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11576 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11625 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11627 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11674 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11692 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11700 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11721 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11722 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11735 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11751 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11785 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11799 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11806 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11807 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11819 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11824 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11985 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11995 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12013 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12022 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12043 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12049 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12070 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12076 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12086 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12101 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12133 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12138 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12177 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12207 | 4 | — | 0150-a-line-of-the.js |
| layers | 12211 | 17 | — | 0150-a-line-of-the.js |
| panel | 12230 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12275 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12350 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12358 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12375 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12426 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12456 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12483 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12488 | 14 | — | 0160-examples.js |
| runStarter | 12502 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12512 | 1 | — | 0160-examples.js |
| useExample | 12654 | 4 | — | 0160-examples.js |
| openExamples | 12658 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12694 | 8 | — | 0170-catalogs.js |
| readCatalog | 12702 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12756 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12764 | 7 | — | 0170-catalogs.js |
| catName | 12812 | 1 | — | 0170-catalogs.js |
| openCatalog | 12974 | 68 | — | 0170-catalogs.js |
| localName | 13047 | 8 | — | 0170-catalogs.js |
| catalogRow | 13055 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13095 | 6 | — | 0170-catalogs.js |
| argSep | 13103 | 1 | — | 0170-catalogs.js |
| syntaxText | 13104 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13115 | 4 | — | 0170-catalogs.js |
| useItem | 13119 | 5 | — | 0170-catalogs.js |
| unitText | 13162 | 5 | — | 0170-catalogs.js |
| loadSugData | 13167 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13174 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13202 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13218 | 15 | — | 0170-catalogs.js |
| unitsIn | 13235 | 14 | — | 0170-catalogs.js |
| unitNote | 13249 | 1 | — | 0170-catalogs.js |
| conversionChips | 13277 | 13 | — | 0170-catalogs.js |
| nameChips | 13292 | 40 | — | 0170-catalogs.js |
| unitCategory | 13333 | 4 | — | 0170-catalogs.js |
| showSuggest | 13337 | 11 | — | 0170-catalogs.js |
| applySuggest | 13349 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13376 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13418 | 62 | — | 0170-catalogs.js |
| argContext | 13486 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13504 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13541 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13573 | 1 | — | 0180-plot.js |
| topParts | 13575 | 12 | — | 0180-plot.js |
| topEquals | 13588 | 9 | — | 0180-plot.js |
| polarText | 13598 | 1 | — | 0180-plot.js |
| lineItems | 13600 | 28 | — | 0180-plot.js |
| equal2dKey | 13632 | 1 | — | 0180-plot.js |
| equal2dFor | 13633 | 9 | — | 0180-plot.js |
| plotItems | 13642 | 7 | — | 0180-plot.js |
| itemDefines | 13652 | 1 | — | 0180-plot.js |
| boxKind | 13667 | 1 | — | 0180-plot.js |
| tRange | 13669 | 1 | — | 0180-plot.js |
| sampleCurve | 13671 | 28 | — | 0180-plot.js |
| marchCells | 13701 | 48 | — | 0180-plot.js |
| gridAxis | 13749 | 1 | — | 0180-plot.js |
| computeImplicit | 13751 | 50 | — | 0180-plot.js |
| implicitWindow | 13802 | 8 | — | 0180-plot.js |
| shownExpr | 13813 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13825 | 1 | — | 0190-sliders.js |
| fkLetters | 13828 | 4 | — | 0190-sliders.js |
| sliderLetters | 13832 | 10 | — | 0190-sliders.js |
| withSliders | 13843 | 4 | — | 0190-sliders.js |
| sliderOf | 13850 | 9 | — | 0190-sliders.js |
| sliderSet | 13859 | 5 | — | 0190-sliders.js |
| sliderValues | 13864 | 5 | — | 0190-sliders.js |
| sliderShown | 13869 | 1 | — | 0190-sliders.js |
| sliderBox | 13872 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14000 | 22 | — | 0190-sliders.js |
| sliderGif | 14024 | 39 | — | 0190-sliders.js |
| frameWithBand | 14064 | 12 | — | 0190-sliders.js |
| closedCurve | 14078 | 6 | — | 0190-sliders.js |
| selfCrossings | 14090 | 35 | — | 0190-sliders.js |
| crossesItself | 14125 | 40 | — | 0190-sliders.js |
| polarCover | 14174 | 42 | — | 0190-sliders.js |
| overlapShare | 14216 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14256 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14287 | 1 | — | 0190-sliders.js |
| curveValue | 14288 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14309 | 23 | — | 0190-sliders.js |
| computeCurves | 14332 | 12 | — | 0190-sliders.js |
| curvesBox | 14345 | 8 | — | 0190-sliders.js |
| drawCurves | 14353 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14373 | 10 | — | 0190-sliders.js |
| openPlot | 14383 | 212 | — | 0190-sliders.js |
| openPlotWith | 14603 | 30 | — | 0190-sliders.js |
| askEngine | 14638 | 4 | — | 0190-sliders.js |
| askNumber | 14647 | 4 | — | 0190-sliders.js |
| askText | 14653 | 1 | — | 0190-sliders.js |
| withoutC | 14657 | 8 | — | 0190-sliders.js |
| applyPending | 14666 | 45 | — | 0190-sliders.js |
| compute | 14711 | 98 | — | 0190-sliders.js |
| autoView | 14809 | 50 | — | 0190-sliders.js |
| ctlRoom | 14860 | 4 | — | 0190-sliders.js |
| withoutRoom | 14865 | 5 | — | 0190-sliders.js |
| gifRoom | 14871 | 5 | — | 0190-sliders.js |
| niceStep | 14876 | 6 | — | 0190-sliders.js |
| fmt | 14883 | 7 | — | 0190-sliders.js |
| gridValues | 14892 | 8 | — | 0190-sliders.js |
| viewOk | 14901 | 4 | — | 0190-sliders.js |
| draw | 14905 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15016 | 27 | — | 0190-sliders.js |
| shortValue | 15045 | 10 | — | 0190-sliders.js |
| zoom | 15055 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15086 | 134 | — | 0190-sliders.js |
| showPoint | 15220 | 22 | — | 0190-sliders.js |
| setItems | 15243 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15275 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15323 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15324 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15329 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15345 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15349 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15350 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15365 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15394 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15404 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15429 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15490 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15495 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15496 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15498 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15502 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15513 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15524 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15534 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15560 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15578 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15602 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15614 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15623 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15626 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15628 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15636 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15656 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15679 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15687 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15689 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15703 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15729 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15731 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15737 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15752 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15760 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15762 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15782 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15805 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15811 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15818 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15840 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15871 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15877 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15887 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15919 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15939 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15941 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15951 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15969 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 15977 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15984 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16001 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16013 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16026 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16028 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16033 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16039 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16040 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16042 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16043 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16050 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16060 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16068 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16120 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16125 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16133 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16148 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16180 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16248 | 62 | — | 0230-area.js |
| syncAreaBox | 16311 | 8 | — | 0230-area.js |
| setAreaOpen | 16321 | 11 | — | 0230-area.js |
| revToggled | 16334 | 11 | — | 0230-area.js |
| revFailed | 16353 | 6 | — | 0230-area.js |
| revLit | 16359 | 1 | — | 0230-area.js |
| revTo3d | 16360 | 25 | — | 0230-area.js |
| revHint | 16387 | 13 | — | 0230-area.js |
| revReady | 16402 | 7 | — | 0230-area.js |
| buildShapes | 16413 | 27 | — | 0230-area.js |
| buildShapes2d | 16440 | 1 | — | 0230-area.js |
| drawShape2d | 16443 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16455 | 23 | — | 0230-area.js |
| areaG | 16478 | 1 | — | 0230-area.js |
| areaTyped | 16482 | 1 | — | 0230-area.js |
| areaPairChanged | 16483 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16555 | 16 | — | 0230-area.js |
| findCrossings | 16575 | 44 | — | 0230-area.js |
| crossingsOver | 16622 | 12 | — | 0230-area.js |
| niceNumber | 16636 | 14 | — | 0230-area.js |
| short | 16650 | 1 | — | 0230-area.js |
| splitRoots | 16652 | 8 | — | 0230-area.js |
| computeArea | 16663 | 11 | — | 0230-area.js |
| areaNotDrawn | 16675 | 10 | — | 0230-area.js |
| areaKey | 16686 | 4 | — | 0230-area.js |
| showAreaMode | 16690 | 7 | — | 0230-area.js |
| setAreaMode | 16697 | 11 | — | 0230-area.js |
| revealArea | 16709 | 9 | — | 0230-area.js |
| computeAreaOnly | 16719 | 95 | — | 0230-area.js |
| seriesY | 16816 | 11 | — | 0230-area.js |
| drawArea | 16827 | 88 | — | 0230-area.js |
| fmtK | 16916 | 5 | — | 0230-area.js |
| revState | 16922 | 4 | — | 0230-area.js |
| revUndoable | 16926 | 12 | — | 0230-area.js |
| revRestore | 16938 | 7 | — | 0230-area.js |
| revOpen | 16946 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16965 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16966 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16968 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16973 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16985 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 16988 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17001 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17016 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17065 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17072 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17079 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17090 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17113 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17134 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17148 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17158 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17162 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17217 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17219 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17365 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17392 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17483 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17629 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17661 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17674 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17690 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17691 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17693 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17705 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17718 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17725 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17729 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17740 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17946 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17963 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18129 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18147 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18150 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18174 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18194 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18201 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18226 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18239 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18305 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18418 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18453 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18466 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18496 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18518 | 1 | — | 0260-volume.js |
| shapeTo3d | 18520 | 7 | — | 0260-volume.js |
| buildVolume3d | 18527 | 143 | — | 0260-volume.js |
| volumeAuto | 18672 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18684 | 6 | — | 0260-volume.js |
| drawSphere | 18692 | 26 | — | 0260-volume.js |
| clearVolume | 18719 | 8 | — | 0260-volume.js |
| setVolumeShade | 18729 | 15 | — | 0260-volume.js |
| solidNow | 18752 | 7 | — | 0260-volume.js |
| showSolidValues | 18759 | 17 | — | 0260-volume.js |
| solidRefresh | 18777 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18782 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18789 | 30 | — | 0260-volume.js |
| volumeSetup | 18820 | 10 | — | 0260-volume.js |
| realRegion | 18840 | 10 | — | 0260-volume.js |
| findRealRegion | 18850 | 58 | — | 0260-volume.js |
| signChanges | 18909 | 9 | — | 0260-volume.js |
| polar | 18918 | 1 | — | 0260-volume.js |
| regionExpr | 18921 | 6 | — | 0260-volume.js |
| regionNumeric | 18929 | 10 | — | 0260-volume.js |
| regionDigits | 18940 | 1 | — | 0260-volume.js |
| regionExact | 18946 | 1 | — | 0260-volume.js |
| regionIntegral | 18949 | 8 | — | 0260-volume.js |
| aboutValue | 18958 | 1 | — | 0260-volume.js |
| computeVolume | 18961 | 32 | — | 0260-volume.js |
| encOffer | 18996 | 9 | — | 0260-volume.js |
| computeSurface | 19007 | 71 | — | 0260-volume.js |
| encD | 19101 | 1 | — | 0260-volume.js |
| encGrid | 19103 | 5 | — | 0260-volume.js |
| encParts | 19109 | 22 | — | 0260-volume.js |
| encEdge | 19133 | 14 | — | 0260-volume.js |
| nearSimples | 19148 | 12 | — | 0260-volume.js |
| nearSimple | 19160 | 1 | — | 0260-volume.js |
| shiftSq | 19162 | 1 | — | 0260-volume.js |
| encValues | 19164 | 1 | — | 0260-volume.js |
| encRound | 19166 | 39 | — | 0260-volume.js |
| encRect | 19207 | 33 | — | 0260-volume.js |
| encSum | 19242 | 28 | — | 0260-volume.js |
| encNumeric | 19272 | 6 | — | 0260-volume.js |
| encText | 19279 | 12 | — | 0260-volume.js |
| encExpr | 19293 | 13 | — | 0260-volume.js |
| encIntegral | 19308 | 20 | — | 0260-volume.js |
| encRegion | 19331 | 34 | — | 0260-volume.js |
| computeEnclosed | 19366 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19456 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19457 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19470 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19482 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19503 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19505 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19605 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19678 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19695 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19695 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19697 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19705 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19720 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19728 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19734 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19769 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19779 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19791 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19875 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19881 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19890 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19969 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19971 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19980 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20005 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20036 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20102 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20122 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20135 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20146 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20147 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20153 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20211 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20212 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20212 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20213 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20214 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20215 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20216 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20253 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20267 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20268 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20274 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20298 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20307 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20342 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20349 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20352 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20359 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20377 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20384 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20412 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20419 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20424 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20425 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20613 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20626 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20676 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20684 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20700 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20734 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20752 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20753 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20760 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20766 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20778 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20783 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20798 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20817 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20838 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20888 | 10 | — | 0290-3d-plot-1.js |
| labText | 20899 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20902 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20903 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20914 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20929 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20934 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20953 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20968 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20997 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20999 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21001 | 1 | — | 0290-3d-plot-1.js |
| digits | 21003 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21013 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21017 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21024 | 29 | — | 0290-3d-plot-1.js |
| digText | 21054 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21063 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21065 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21067 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21071 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21083 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21163 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21172 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21188 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21195 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21368 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21395 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21424 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21445 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21457 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21470 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21483 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21541 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21544 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21573 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21651 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21682 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21723 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21768 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21775 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21781 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21790 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21795 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21801 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21802 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21803 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21807 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21808 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21809 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21817 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21869 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21893 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21950 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21980 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22013 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22037 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22044 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22103 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22110 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22321 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22340 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22383 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22386 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22387 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22389 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22393 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22399 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22514 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22563 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22583 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22718 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22731 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22788 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22909 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23074 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23117 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23318 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23339 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23341 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23352 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23371 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23402 | 1 | — | 0310-3d-plot-3.js |
| pp | 23404 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23407 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23414 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23424 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23431 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23469 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23509 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23517 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23524 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23554 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23556 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23563 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23580 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23594 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23669 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23784 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23854 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23883 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23936 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23961 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24020 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24032 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24284 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24288 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25075 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25088 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25109 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25140 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25360 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25361 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25363 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25372 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25373 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25375 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25378 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25379 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25385 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25396 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25397 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25410 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25443 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25457 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25477 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25500 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25524 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25544 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25561 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25566 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25572 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25586 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25587 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25604 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25630 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25641 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25665 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25678 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25704 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26244 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26250 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26252 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26271 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26329 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26333 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26339 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26347 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26359 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26561 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26623 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26626 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26629 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26630 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26631 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26657 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26664 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26676 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26685 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26705 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26728 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26734 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26738 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26757 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26795 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26839 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26873 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26875 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26876 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26882 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26884 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26896 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26909 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26921 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26932 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26951 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26964 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26986 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26993 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27005 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27010 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27055 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27083 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27098 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27146 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27366 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27391 | 14 | — | 0380-user-definitions.js |
| noteNames | 27406 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27425 | 8 | — | 0380-user-definitions.js |
| noArgument | 27434 | 1 | — | 0380-user-definitions.js |
| savedForm | 27436 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27441 | 30 | — | 0380-user-definitions.js |
| renameDef | 27475 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27486 | 5 | — | 0380-user-definitions.js |
| defsNow | 27492 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27498 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27514 | 1 | — | 0380-user-definitions.js |
| openDefs | 27515 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27670 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27678 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27697 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27725 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27735 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27736 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27745 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27756 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27766 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27810 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27831 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27843 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27856 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27869 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27870 | 28 | — | 0400-history-search-selection.js |
| selKey | 27903 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27904 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27928 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27953 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27961 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27990 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27998 | 12 | — | 0400-history-search-selection.js |
| selMore | 28010 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28083 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28088 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28100 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28101 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28117 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28126 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28156 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28170 | 7 | — | 0410-memory-keys.js |
| showMemory | 28177 | 10 | — | 0410-memory-keys.js |
| memOp | 28193 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28212 | 1 | — | 0410-memory-keys.js |
| memRecall | 28221 | 3 | — | 0410-memory-keys.js |
| memAdd | 28226 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28296 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28302 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28319 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28324 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28341 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28351 | 5 | — | 0420-what-is-new.js |
| CARDS | 28358 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28366 | 5 | — | 0420-what-is-new.js |
| closeNews | 28373 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28374 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28418 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28441 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28442 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28445 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28456 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28458 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28487 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28497 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28502 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28511 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28561 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28563 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28579 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28588 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28597 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28615 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28637 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28655 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28664 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28681 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28684 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28690 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28699 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28709 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28720 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28745 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28749 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28756 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28777 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28778 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28792 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28798 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28804 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28819 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28923 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28930 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28958 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28964 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28973 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28980 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28987 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28989 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28995 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29000 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29005 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29006 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29007 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29016 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29021 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29032 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29039 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29063 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29066 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29083 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29114 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29121 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29124 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29127 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29131 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29142 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29161 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29383 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29401 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29403 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29411 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29414 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29423 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29430 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29437 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29465 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29466 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29470 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29482 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29496 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29558 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29591 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29679 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29692 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29729 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29731 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29733 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29736 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29743 | 1 | — | 0440-everyday-calculations.js |
| grown | 29746 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29748 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29827 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29829 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29868 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29875 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29877 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29878 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29880 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29880 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29882 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29884 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29887 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29891 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29891 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29893 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29894 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29895 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29897 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29899 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29912 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29916 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29917 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29921 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29980 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29990 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30000 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30098 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30172 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30221 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30298 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30342 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30352 | 55 | — | 0445-everyday-calculations-2.js |
| eraOf | 30411 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30418 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30420 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30440 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30441 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30442 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30444 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30447 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30448 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30494 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30509 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30513 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30519 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30525 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30572 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30588 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30590 | 5 | — | 0460-statistics-1.js |
| statNum | 30596 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30611 | 5 | — | 0460-statistics-1.js |
| statVal | 30620 | 4 | — | 0460-statistics-1.js |
| statPlain | 30632 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30643 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30655 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30667 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30680 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30687 | 4 | — | 0460-statistics-1.js |
| statMedian | 30697 | 1 | — | 0460-statistics-1.js |
| statSum | 30701 | 5 | — | 0460-statistics-1.js |
| statOne | 30707 | 17 | — | 0460-statistics-1.js |
| allSame | 30727 | 1 | — | 0460-statistics-1.js |
| statLine | 30730 | 17 | — | 0460-statistics-1.js |
| statR2 | 30749 | 10 | — | 0460-statistics-1.js |
| statModels | 30760 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30877 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30891 | 1 | — | 0460-statistics-1.js |
| notePut | 30892 | 1 | — | 0460-statistics-1.js |
| noteSum | 30893 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30894 | 21 | — | 0460-statistics-1.js |
| slipKey | 30943 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30945 | 155 | — | 0460-statistics-1.js |
| importDecode | 31115 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31132 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31153 | 7 | — | 0460-statistics-1.js |
| importParse | 31161 | 33 | — | 0460-statistics-1.js |
| importFailText | 31194 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31205 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31220 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31295 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31319 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31325 | 2 | — | 0460-statistics-1.js |
| noteWord | 31329 | 1 | — | 0460-statistics-1.js |
| noteUses | 31331 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31345 | 673 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32023 | 9 | — | 0460-statistics-1.js |
| DISTS | 32033 | 7 | — | 0460-statistics-1.js |
| distCheck | 32042 | 7 | — | 0460-statistics-1.js |
| distPdf | 32050 | 14 | — | 0460-statistics-1.js |
| distMoments | 32085 | 7 | — | 0470-statistics-2.js |
| distRange | 32092 | 8 | — | 0470-statistics-2.js |
| distExpr | 32106 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32123 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32166 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32194 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32210 | 8 | — | 0470-statistics-2.js |
| tickNum | 32218 | 1 | — | 0470-statistics-2.js |
| binStep | 32222 | 10 | — | 0470-statistics-2.js |
| statPoly | 32233 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32254 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32256 | 1 | — | 0470-statistics-2.js |
| statsNow | 32262 | 1 | — | 0470-statistics-2.js |
| statsWith | 32269 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32281 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32304 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32318 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33063 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33067 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33068 | 1 | — | 0470-statistics-2.js |
| unitKind | 33079 | 1 | — | 0470-statistics-2.js |
| convUnits | 33082 | 1 | — | 0470-statistics-2.js |
| unitShort | 33084 | 1 | — | 0470-statistics-2.js |
| unitName | 33086 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33088 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33089 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33091 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33093 | 4 | — | 0470-statistics-2.js |
| plainText | 33103 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33105 | 6 | — | 0470-statistics-2.js |
| currencySign | 33112 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33117 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33119 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33122 | 1 | — | 0470-statistics-2.js |
| unitParts | 33124 | 12 | — | 0470-statistics-2.js |
| unitFind | 33137 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33151 | 33 | — | 0470-statistics-2.js |
| openConverter | 33186 | 5 | — | 0470-statistics-2.js |
| convertPane | 33198 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33205 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33658 | 1 | — | 0480-tools-1.js |
| toolMatches | 33659 | 6 | — | 0480-tools-1.js |
| toolTexts | 33670 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33683 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33692 | 4 | — | 0480-tools-1.js |
| toolMoment | 33701 | 1 | — | 0480-tools-1.js |
| toolCopy | 33702 | 1 | — | 0480-tools-1.js |
| toolKeep | 33703 | 1 | — | 0480-tools-1.js |
| toolMemo | 33705 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33706 | 1 | — | 0480-tools-1.js |
| itApi | 33707 | 8 | — | 0480-tools-1.js |
| loadCAD | 33716 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33722 | 4 | — | 0480-tools-1.js |
| cadApi | 33726 | 12 | — | 0480-tools-1.js |
| openCAD | 33738 | 4 | — | 0480-tools-1.js |
| pickCad | 33744 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33769 | 8 | — | 0480-tools-1.js |
| cadArrived | 33777 | 26 | — | 0480-tools-1.js |
| loadAR | 33804 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33807 | 4 | — | 0480-tools-1.js |
| arApi | 33813 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33820 | 3 | — | 0480-tools-1.js |
| loadTech | 33826 | 4 | — | 0480-tools-1.js |
| jsonOf | 33830 | 1 | — | 0480-tools-1.js |
| techApi | 33831 | 23 | — | 0480-tools-1.js |
| openTech | 33854 | 3 | — | 0480-tools-1.js |
| openToolLine | 33858 | 1 | — | 0480-tools-1.js |
| itKindOf | 33863 | 15 | — | 0480-tools-1.js |
| itWork | 33878 | 4 | — | 0480-tools-1.js |
| itPreview | 33883 | 8 | — | 0480-tools-1.js |
| itCommit | 33892 | 11 | — | 0480-tools-1.js |
| updateItBand | 33906 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33922 | 3 | — | 0480-tools-1.js |
| useTool | 33925 | 11 | — | 0480-tools-1.js |
| toolRow | 33936 | 5 | — | 0480-tools-1.js |
| openTools | 33941 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34007 | 2 | — | 0480-tools-1.js |
| PV | 34010 | 23 | — | 0480-tools-1.js |
| PHYS | 34035 | 144 | — | 0480-tools-1.js |
| sigDigits | 34180 | 8 | — | 0480-tools-1.js |
| sigRound | 34190 | 13 | — | 0480-tools-1.js |
| unitShow | 34204 | 1 | — | 0480-tools-1.js |
| supNum | 34205 | 1 | — | 0480-tools-1.js |
| unitDim | 34208 | 8 | — | 0480-tools-1.js |
| closedExpr | 34219 | 1 | — | 0480-tools-1.js |
| physValue | 34220 | 16 | — | 0480-tools-1.js |
| physParse | 34237 | 6 | — | 0480-tools-1.js |
| physSolve | 34249 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34296 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34493 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34494 | 1 | — | 0480-tools-1.js |
| prRng | 34497 | 5 | — | 0480-tools-1.js |
| prGcd | 34502 | 1 | — | 0480-tools-1.js |
| prQ | 34503 | 1 | — | 0480-tools-1.js |
| prQtext | 34504 | 1 | — | 0480-tools-1.js |
| prPoly | 34507 | 9 | — | 0480-tools-1.js |
| prMake | 34517 | 75 | — | 0480-tools-1.js |
| prSteps | 34593 | 1 | — | 0480-tools-1.js |
| prAsk | 34594 | 6 | — | 0480-tools-1.js |
| prAnswer | 34601 | 8 | — | 0480-tools-1.js |
| prParts | 34610 | 7 | — | 0480-tools-1.js |
| prJudge | 34618 | 23 | — | 0480-tools-1.js |
| prHint | 34642 | 11 | — | 0480-tools-1.js |
| prRedo | 34653 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34654 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34655 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34659 | 2 | — | 0480-tools-1.js |
| prIsIT | 34661 | 1 | — | 0480-tools-1.js |
| prSub | 34662 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34663 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34664 | 76 | — | 0480-tools-1.js |
| prAskIT | 34740 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34766 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34778 | 18 | — | 0480-tools-1.js |
| prHintIT | 34797 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34825 | 32 | — | 0480-tools-1.js |
| itGoName | 34973 | 6 | — | 0490-tools-2.js |
| itGo | 34979 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34984 | 23 | — | 0490-tools-2.js |
| openITIndex | 35007 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35021 | 13 | — | 0490-tools-2.js |
| prPrint | 35034 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35044 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35154 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35238 | 1 | — | 0490-tools-2.js |
| cardOf | 35247 | 1 | — | 0490-tools-2.js |
| levelName | 35248 | 1 | — | 0490-tools-2.js |
| openLearn | 35249 | 30 | — | 0490-tools-2.js |
| cardGraph | 35280 | 37 | — | 0490-tools-2.js |
| cardExample | 35321 | 18 | — | 0490-tools-2.js |
| cardSection | 35339 | 1 | — | 0490-tools-2.js |
| symLearned | 35356 | 1 | — | 0490-tools-2.js |
| symDictInto | 35357 | 25 | — | 0490-tools-2.js |
| symExample | 35386 | 7 | — | 0490-tools-2.js |
| symSlider | 35394 | 28 | — | 0490-tools-2.js |
| openSymCard | 35423 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35450 | 33 | — | 0490-tools-2.js |
| openCard | 35484 | 34 | — | 0490-tools-2.js |
| autoArgs | 35519 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35520 | 27 | — | 0490-tools-2.js |
| keyWhere | 35551 | 8 | — | 0490-tools-2.js |
| howShown | 35559 | 1 | — | 0490-tools-2.js |
| howGo | 35560 | 1 | — | 0490-tools-2.js |
| howRow | 35561 | 9 | — | 0490-tools-2.js |
| cardForLine | 35571 | 24 | — | 0490-tools-2.js |
| cardKeys | 35596 | 1 | — | 0490-tools-2.js |
| cardHow | 35601 | 7 | — | 0490-tools-2.js |
| lsE | 35609 | 1 | — | 0490-tools-2.js |
| lsS | 35610 | 1 | — | 0490-tools-2.js |
| ownText | 35612 | 1 | — | 0490-tools-2.js |
| lessonFill | 35623 | 10 | — | 0490-tools-2.js |
| prHow | 35635 | 1 | — | 0490-tools-2.js |
| unitSheet | 35638 | 10 | — | 0490-tools-2.js |
| newestLine | 35651 | 1 | — | 0490-tools-2.js |
| openToolId | 35652 | 1 | — | 0490-tools-2.js |
| open3dTry | 35653 | 7 | — | 0490-tools-2.js |
| needLine | 35660 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35661 | 36 | — | 0490-tools-2.js |
| openAppCard | 35697 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35716 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35721 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35729 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35741 | 8 | — | 0500-lists.js |
| openLists | 35749 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35773 | 2 | — | 0510-result-actions.js |
| copyActs | 35775 | 1 | — | 0510-result-actions.js |
| valueSheet | 35776 | 6 | — | 0510-result-actions.js |
| resultSheet | 35790 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35803 | 7 | — | 0510-result-actions.js |
| keepResult | 35817 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35992 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36200 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36243 | 1 | — | 0520-settings.js |
| updateChips | 36244 | 12 | — | 0520-settings.js |
| fitBar | 36264 | 6 | — | 0520-settings.js |
| fitEntry | 36289 | 27 | — | 0520-settings.js |
| fieldInSight | 36318 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36328 | 10 | — | 0520-settings.js |
| precisionOther | 36339 | 6 | — | 0520-settings.js |
| cycle | 36345 | 7 | — | 0520-settings.js |
| quickNow | 36356 | 1 | — | 0520-settings.js |
| quickSheet | 36357 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36379 | 6 | — | 0520-settings.js |
| saveSettings | 36390 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36408 | 5 | — | 0530-about.js |
| shareApp | 36414 | 6 | — | 0530-about.js |
| sendFeedback | 36422 | 9 | — | 0530-about.js |
| openAbout | 36431 | 51 | — | 0530-about.js |
| loadLicenses | 36483 | 10 | — | 0530-about.js |
| openLicenses | 36493 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36522 | 1 | — | 0540-pro.js |
| proPrompt | 36528 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36565 | 5 | — | 0540-pro.js |
| openTerms | 36573 | 1 | — | 0540-pro.js |
| cautionLine | 36579 | 4 | — | 0540-pro.js |
| joinSentences | 36584 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36589 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36601 | 1 | — | 0540-pro.js |
| PRO_LINE | 36603 | 24 | — | 0540-pro.js |
| PRO_INFO | 36628 | 32 | — | 0540-pro.js |
| proFeatures | 36664 | 7 | — | 0540-pro.js |
| proIco | 36694 | 6 | — | 0540-pro.js |
| freeFeatures | 36701 | 6 | — | 0540-pro.js |
| openPro | 36707 | 7 | — | 0540-pro.js |
| proStrip | 36718 | 18 | — | 0540-pro.js |
| fillPro | 36736 | 78 | — | 0540-pro.js |
| buyPro | 36814 | 4 | — | 0540-pro.js |
| restorePro | 36818 | 5 | — | 0540-pro.js |
| proChanged | 36824 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36840 | 30 | — | 0550-export.js |
| plainNumber | 36875 | 4 | — | 0550-export.js |
| clearHistImport | 36887 | 4 | histImport | 0550-export.js |
| importHistory | 36891 | 6 | histImport | 0550-export.js |
| csvContext | 36912 | 6 | — | 0550-export.js |
| readContext | 36918 | 13 | — | 0550-export.js |
| mapSnapshot | 36931 | 1 | — | 0550-export.js |
| fitFormOk | 36936 | 1 | — | 0550-export.js |
| histArith | 36937 | 1 | — | 0550-export.js |
| histValueOk | 36938 | 1 | — | 0550-export.js |
| saysExact | 36941 | 1 | — | 0550-export.js |
| keptValueOk | 36942 | 1 | — | 0550-export.js |
| histDec | 36950 | 1 | — | 0550-export.js |
| histKindCell | 36958 | 1 | — | 0550-export.js |
| histValueCell | 36966 | 1 | — | 0550-export.js |
| histSolFits | 36969 | 9 | — | 0550-export.js |
| histValueFits | 36981 | 21 | — | 0550-export.js |
| histToolFromFile | 37006 | 15 | — | 0550-export.js |
| exprForm | 37025 | 1 | — | 0550-export.js |
| histKeyExpr | 37026 | 1 | — | 0550-export.js |
| histFromComma | 37028 | 7 | — | 0550-export.js |
| histFromFile | 37039 | 6 | — | 0550-export.js |
| histExprFromFile | 37048 | 4 | — | 0550-export.js |
| histMinute | 37054 | 1 | — | 0550-export.js |
| histFileSame | 37067 | 23 | — | 0550-export.js |
| histAnswerKey | 37093 | 6 | — | 0550-export.js |
| histSameLine | 37102 | 2 | — | 0550-export.js |
| renumberRead | 37108 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37123 | 6 | — | 0550-export.js |
| parseHistoryFile | 37130 | 94 | — | 0550-export.js |
| histCsvKey | 37249 | 1 | — | 0550-export.js |
| readHistoryFile | 37258 | 85 | histPinned | 0550-export.js |
| historyFileText | 37347 | 1 | — | 0550-export.js |
| exportHistory | 37350 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37381 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37386 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37394 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37404 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37410 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37419 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37437 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37467 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37490 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37497 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37534 | 7 | — | 0570-back-pause.js |
| resetKeys | 37545 | 5 | — | 0570-back-pause.js |
| resetSheet | 37550 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37575 | 12 | — | 0570-back-pause.js |
| undoReady | 37589 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37593 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37595 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37598 | 7 | — | 0570-back-pause.js |
| resetAll | 37605 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37635 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37644 | 23 | — | 0570-back-pause.js |
| defsOf | 37667 | 1 | — | 0570-back-pause.js |
| namesGone | 37669 | 10 | — | 0570-back-pause.js |
| putBackLater | 37682 | 7 | — | 0570-back-pause.js |
| lostSheet | 37691 | 10 | — | 0570-back-pause.js |
| resetUndo | 37701 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37762 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37771 | 4 | — | 0570-back-pause.js |
| plainObj | 37775 | 1 | — | 0570-back-pause.js |
| keptInner | 37777 | 1 | — | 0570-back-pause.js |
| nameOk | 37779 | 1 | — | 0570-back-pause.js |
| textOk | 37780 | 1 | — | 0570-back-pause.js |
| defVarOk | 37781 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37782 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37785 | 2 | — | 0570-back-pause.js |
| backupValue | 37788 | 57 | — | 0570-back-pause.js |
| backupCheck | 37848 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37897 | 4 | — | 0570-back-pause.js |
| utf8Size | 37922 | 10 | — | 0570-back-pause.js |
| megabytes | 37932 | 1 | — | 0570-back-pause.js |
| groupedInt | 37933 | 1 | — | 0570-back-pause.js |
| backupOver | 37935 | 35 | — | 0570-back-pause.js |
| backupData | 37971 | 24 | — | 0570-back-pause.js |
| backupExport | 37995 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38032 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38046 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38064 | 13 | — | 0570-back-pause.js |
| backupArrived | 38078 | 7 | — | 0570-back-pause.js |
| backupSheet | 38086 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38116 | 1 | — | 0570-back-pause.js |
| defineEach | 38118 | 13 | — | 0570-back-pause.js |
| backupApply | 38131 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38182 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38183 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38216 | 3 | — | 0580-boot.js |
| activeSkin | 38219 | 1 | — | 0580-boot.js |
| skinFace | 38221 | 6 | — | 0580-boot.js |
| openSettingAt | 38228 | 8 | — | 0580-boot.js |
| openThemes | 38237 | 5 | — | 0580-boot.js |
| closeSkinTip | 38247 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38248 | 21 | skinTip | 0580-boot.js |
| tellBars | 38272 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38282 | 7 | — | 0580-boot.js |
| addKeyHint | 38290 | 4 | — | 0580-boot.js |
| syncKeyHints | 38294 | 6 | — | 0580-boot.js |
| fitKeyHints | 38302 | 13 | — | 0580-boot.js |
| applyTheme | 38316 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38347 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38372 | 19 | — | 0580-boot.js |
| chooseLanguage | 38394 | 5 | — | 0580-boot.js |
| langAutoLabel | 38400 | 5 | — | 0580-boot.js |
| langAutoNote | 38405 | 1 | — | 0580-boot.js |
| setLanguage | 38406 | 25 | — | 0580-boot.js |
| boot | 38455 | 29 | — | 0580-boot.js |
| startupMark | 38489 | 8 | — | 0580-boot.js |
| startEngine | 38497 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
