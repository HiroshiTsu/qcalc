# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,556、ページの関数の一番上の関数 1,754、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24290 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32320 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31347 | 673 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25706 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5520 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24034 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33207 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 29163 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 27148 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 14385 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35994 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17742 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26361 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23119 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9405 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34298 | 189 | tools | 0480-tools-1.js |
| build3d | 20427 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22112 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21197 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17965 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22911 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11826 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30947 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27517 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17221 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 34037 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17485 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18529 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4949 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15088 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11995 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1818 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2813 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29400 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1640 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11147 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1825 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27698 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8521 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27811 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31220 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1822 | 57 | 2 | keepLine, releaseKept |
| histSel | 1800 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1827 | 8 | 2 | liveCell, liveCellOff |
| page | 2109 | 7 | 2 | setPage, settingsChanged |
| sugData | 13137 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1802 | 5 | 2 | memAdd, memOp |
| backupTip | 38183 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1800 | 4 | 2 | closeNews, showNews |
| fromBand | 1828 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5449 | 4 | 2 | commit, commitWork |
| ansLater | 564 | 3 | 2 | ansAgain, ansBack |
| committing | 5449 | 3 | 2 | commit, commitWork |
| skinTip | 38248 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1800 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1827 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1898 | 2 | 2 | autoFold, foldKeys |
| refitT | 813 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 894 | 1 | 2 | openSettings, saveSettings |
| livePending | 1826 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5449 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12484 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13137 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36886 | 1 | 2 | clearHistImport, importHistory |
| S | 862 | 81 | 1 | openSettings |
| NF | 926 | 44 | 1 | applyNumFmt |
| commaMode | 926 | 33 | 1 | applyNumFmt |
| engineReady | 3526 | 11 | 1 | startEngine |
| ansNos | 1658 | 10 | 1 | setAnsNos |
| PRO | 1203 | 6 | 1 | proChanged |
| keysFolded | 2362 | 6 | 1 | foldKeys |
| rpnKeys | 2273 | 5 | 1 | buildKeypad |
| dualKeys | 2318 | 5 | 1 | applyDualKeys |
| histTouching | 1841 | 4 | 1 | histTouchEnd |
| digitsSeen | 28589 | 4 | 1 | digitsMark |
| histReveal | 1831 | 3 | 1 | revealHistLine |
| pinch | 1958 | 3 | 1 | bindPinch |
| engineName | 36400 | 3 | 1 | startEngine |
| ansFromPage | 574 | 2 | 1 | setAnsFromPage |
| liveRes | 1826 | 2 | 1 | showPreview |
| progEl | 2490 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3526 | 2 | 1 | exprChanged |
| busyTimer | 5449 | 2 | 1 | commitWork |
| flashTimer | 5813 | 2 | 1 | flashRecorded |
| iRad | 15494 | 2 | 1 | computeCurveSolid |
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
| givenExpr | 3493 | 23 | — | 0090-elements-2.js |
| normalizeField | 3516 | 7 | — | 0090-elements-2.js |
| noteField | 3533 | 9 | — | 0090-elements-2.js |
| stepField | 3542 | 13 | — | 0090-elements-2.js |
| syncTyping | 3557 | 1 | — | 0090-elements-2.js |
| exprChanged | 3558 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3579 | 1 | — | 0090-elements-2.js |
| asRead | 3580 | 1 | — | 0090-elements-2.js |
| treeProblem | 3582 | 22 | — | 0090-elements-2.js |
| isOpen | 3605 | 1 | — | 0090-elements-2.js |
| updateMathView | 3609 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3642 | 9 | — | 0090-elements-2.js |
| mathMarks | 3654 | 9 | — | 0090-elements-2.js |
| naturalSource | 3667 | 8 | — | 0090-elements-2.js |
| revealAt | 3675 | 10 | — | 0090-elements-2.js |
| revealIn | 3686 | 5 | — | 0090-elements-2.js |
| inputNotes | 3736 | 70 | — | 0090-elements-2.js |
| withNotes | 3808 | 10 | — | 0090-elements-2.js |
| previewFor | 3820 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3845 | 9 | — | 0090-elements-2.js |
| previewRefs | 3857 | 9 | — | 0090-elements-2.js |
| runPreview | 3866 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3903 | 16 | — | 0090-elements-2.js |
| resultOf | 3921 | 1 | — | 0090-elements-2.js |
| shownText | 3922 | 6 | — | 0090-elements-2.js |
| displayResult | 3928 | 6 | — | 0090-elements-2.js |
| copyResultText | 3936 | 5 | — | 0090-elements-2.js |
| latexOf | 3944 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3978 | 20 | — | 0090-elements-2.js |
| ungroupText | 4000 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4006 | 4 | — | 0090-elements-2.js |
| resultText | 4010 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4021 | 40 | — | 0090-elements-2.js |
| supText | 4074 | 1 | — | 0090-elements-2.js |
| topApprox | 4076 | 13 | — | 0090-elements-2.js |
| resultLines | 4090 | 7 | — | 0090-elements-2.js |
| hasUnits | 4098 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4104 | 7 | — | 0090-elements-2.js |
| numberNodes | 4114 | 41 | — | 0090-elements-2.js |
| plainInto | 4156 | 14 | — | 0090-elements-2.js |
| groupText | 4176 | 14 | — | 0090-elements-2.js |
| mathWords | 4194 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4258 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4289 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4326 | 7 | — | 0090-elements-2.js |
| showResult | 4333 | 20 | — | 0090-elements-2.js |
| showReply | 4353 | 1 | — | 0090-elements-2.js |
| fitLines | 4356 | 33 | — | 0090-elements-2.js |
| isMathWord | 4392 | 1 | — | 0090-elements-2.js |
| mathResult | 4395 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4606 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4607 | 6 | — | 0090-elements-2.js |
| argName | 4693 | 8 | — | 0090-elements-2.js |
| argNames | 4701 | 1 | — | 0090-elements-2.js |
| kindText | 4702 | 7 | — | 0090-elements-2.js |
| localMessage | 4711 | 16 | — | 0090-elements-2.js |
| sayable | 4735 | 1 | — | 0090-elements-2.js |
| POLE | 4736 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4737 | 1 | — | 0090-elements-2.js |
| typedCall | 4739 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4743 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4754 | 1 | — | 0100-giac-1.js |
| casKind | 4758 | 4 | — | 0100-giac-1.js |
| lateReply | 4762 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4764 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4777 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4778 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4788 | 7 | — | 0100-giac-1.js |
| casHint | 4796 | 13 | — | 0100-giac-1.js |
| casLoad | 4812 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4816 | 9 | — | 0100-giac-1.js |
| casFailText | 4827 | 1 | — | 0100-giac-1.js |
| casPlain | 4834 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4835 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4840 | 6 | — | 0100-giac-1.js |
| casChecks | 4849 | 1 | — | 0100-giac-1.js |
| casSame | 4850 | 1 | — | 0100-giac-1.js |
| casClose | 4850 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4851 | 1 | — | 0100-giac-1.js |
| casCheck | 4851 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4858 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4888 | 21 | — | 0100-giac-1.js |
| casAngled | 4914 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4920 | 16 | — | 0100-giac-1.js |
| casSigned | 4939 | 9 | — | 0100-giac-1.js |
| casTry | 4949 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5097 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5120 | 64 | — | 0100-giac-1.js |
| whyNone | 5185 | 6 | — | 0100-giac-1.js |
| topArgs | 5192 | 10 | — | 0100-giac-1.js |
| orderNote | 5204 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5207 | 1 | — | 0100-giac-1.js |
| engineForm | 5208 | 1 | — | 0100-giac-1.js |
| exactAgain | 5219 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5230 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5268 | 15 | — | 0100-giac-1.js |
| quantityName | 5283 | 1 | — | 0100-giac-1.js |
| dimText | 5285 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5297 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5302 | 25 | — | 0100-giac-1.js |
| showPreview | 5335 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5347 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5348 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5349 | 36 | — | 0100-giac-1.js |
| inchHint | 5388 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5402 | 1 | — | 0100-giac-1.js |
| symbolNote | 5405 | 21 | — | 0100-giac-1.js |
| inNote | 5427 | 4 | — | 0100-giac-1.js |
| inchNote | 5431 | 10 | — | 0100-giac-1.js |
| cutMessage | 5442 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5464 | 1 | — | 0100-giac-1.js |
| fieldStep | 5465 | 1 | — | 0100-giac-1.js |
| later | 5466 | 1 | — | 0100-giac-1.js |
| waits | 5467 | 1 | — | 0100-giac-1.js |
| commit | 5488 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5507 | 7 | — | 0100-giac-1.js |
| exactCame | 5517 | 3 | — | 0100-giac-1.js |
| commitWork | 5520 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5805 | 1 | — | 0100-giac-1.js |
| keptStale | 5806 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5810 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5814 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5824 | 12 | — | 0100-giac-1.js |
| keepLine | 5836 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5877 | 20 | — | 0100-giac-1.js |
| releaseKept | 5899 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5931 | 1 | — | 0100-giac-1.js |
| keptCut | 5938 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5989 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6014 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6042 | 16 | — | 0100-giac-1.js |
| definitionMade | 6058 | 27 | — | 0100-giac-1.js |
| setInput | 6085 | 12 | — | 0100-giac-1.js |
| hasAns | 6103 | 1 | — | 0110-giac-2.js |
| ansResolved | 6104 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6125 | 7 | — | 0110-giac-2.js |
| announce | 6157 | 7 | — | 0110-giac-2.js |
| formBoxes | 6190 | 1 | — | 0110-giac-2.js |
| cfRow | 6192 | 1 | — | 0110-giac-2.js |
| cfCol | 6193 | 1 | — | 0110-giac-2.js |
| cfOp | 6194 | 1 | — | 0110-giac-2.js |
| cfBig | 6195 | 1 | — | 0110-giac-2.js |
| cfT | 6196 | 1 | — | 0110-giac-2.js |
| cfLbl | 6197 | 1 | — | 0110-giac-2.js |
| textWidth | 6297 | 1 | — | 0110-giac-2.js |
| cfTeX | 6299 | 1 | — | 0110-giac-2.js |
| renderTeX | 6300 | 4 | — | 0110-giac-2.js |
| scanBox | 6308 | 11 | — | 0110-giac-2.js |
| boxText | 6320 | 5 | — | 0110-giac-2.js |
| asUnknown | 6328 | 5 | — | 0110-giac-2.js |
| formUnknown | 6336 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6338 | 9 | — | 0110-giac-2.js |
| formVar | 6348 | 5 | — | 0110-giac-2.js |
| formValue | 6353 | 10 | — | 0110-giac-2.js |
| eqNames | 6364 | 4 | — | 0110-giac-2.js |
| countEq | 6368 | 1 | — | 0110-giac-2.js |
| formProblems | 6370 | 36 | — | 0110-giac-2.js |
| formMissing | 6407 | 9 | — | 0110-giac-2.js |
| openForm | 6417 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6540 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6602 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6626 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6676 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6680 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6715 | 7 | — | 0110-giac-2.js |
| showCellPos | 6722 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6727 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6756 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6766 | 1 | — | 0110-giac-2.js |
| buildEquations | 6767 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6801 | 2 | — | 0110-giac-2.js |
| removeEquation | 6803 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6814 | 6 | — | 0110-giac-2.js |
| eqSide | 6821 | 5 | — | 0110-giac-2.js |
| solveExpr | 6826 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6840 | 4 | — | 0110-giac-2.js |
| closeForm | 6844 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6856 | 4 | — | 0110-giac-2.js |
| focusBox | 6863 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6872 | 11 | — | 0110-giac-2.js |
| formEnter | 6886 | 17 | — | 0110-giac-2.js |
| formChanged | 6903 | 68 | — | 0110-giac-2.js |
| revealResult | 6975 | 14 | — | 0110-giac-2.js |
| formInsert | 6990 | 17 | — | 0110-giac-2.js |
| formCalculate | 7007 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7040 | 8 | — | 0110-giac-2.js |
| formRestore | 7048 | 8 | — | 0110-giac-2.js |
| formRemember | 7057 | 19 | — | 0110-giac-2.js |
| keepDraft | 7079 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7084 | 5 | — | 0110-giac-2.js |
| formStep | 7090 | 14 | — | 0110-giac-2.js |
| formClear | 7104 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7115 | 23 | — | 0110-giac-2.js |
| matrixCells | 7139 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7149 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7162 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7179 | 11 | — | 0110-giac-2.js |
| pasteValue | 7192 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7200 | 10 | — | 0110-giac-2.js |
| pastedValues | 7211 | 12 | — | 0110-giac-2.js |
| pasteText | 7225 | 6 | — | 0110-giac-2.js |
| clipApi | 7234 | 1 | — | 0110-giac-2.js |
| clipShow | 7237 | 4 | — | 0110-giac-2.js |
| clipLook | 7241 | 8 | — | 0110-giac-2.js |
| clipPaste | 7249 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7262 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7329 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7338 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7367 | 27 | — | 0110-giac-2.js |
| parseBlock | 7394 | 17 | — | 0110-giac-2.js |
| formPaste | 7411 | 42 | — | 0110-giac-2.js |
| splitTop | 7455 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7466 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7509 | 9 | — | 0110-giac-2.js |
| hasX | 7524 | 1 | — | 0110-giac-2.js |
| r6 | 7525 | 1 | — | 0110-giac-2.js |
| eqVars | 7526 | 4 | — | 0110-giac-2.js |
| formGraphable | 7530 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7550 | 12 | — | 0110-giac-2.js |
| around | 7562 | 1 | — | 0110-giac-2.js |
| pairText | 7563 | 1 | — | 0110-giac-2.js |
| formGraph | 7564 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7648 | 11 | — | 0120-giac-3.js |
| plotSystem | 7660 | 15 | — | 0120-giac-3.js |
| matrixRows | 7686 | 15 | — | 0120-giac-3.js |
| graphRoute | 7701 | 39 | — | 0120-giac-3.js |
| graphOf | 7740 | 23 | — | 0120-giac-3.js |
| graphLabel | 7764 | 2 | — | 0120-giac-3.js |
| plottable | 7771 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7780 | 1 | — | 0120-giac-3.js |
| beforeClose | 7782 | 4 | — | 0120-giac-3.js |
| selectBox | 7788 | 17 | — | 0120-giac-3.js |
| firstPart | 7807 | 1 | — | 0120-giac-3.js |
| referenceParts | 7821 | 1 | — | 0120-giac-3.js |
| referenceText | 7822 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7823 | 1 | — | 0120-giac-3.js |
| lineRefs | 7825 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7826 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7853 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7875 | 1 | — | 0120-giac-3.js |
| refsPut | 7877 | 22 | — | 0120-giac-3.js |
| putAns | 7903 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7914 | 1 | — | 0120-giac-3.js |
| isOwnName | 7925 | 1 | — | 0120-giac-3.js |
| ansApart | 7926 | 1 | — | 0120-giac-3.js |
| ansFixed | 7927 | 12 | — | 0120-giac-3.js |
| ansNot | 7939 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7953 | 1 | — | 0120-giac-3.js |
| hasConstant | 7986 | 4 | — | 0120-giac-3.js |
| rowValue | 7991 | 9 | — | 0120-giac-3.js |
| insertText | 8004 | 1 | — | 0120-giac-3.js |
| wrapValue | 8005 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8008 | 7 | — | 0120-giac-3.js |
| roundHowText | 8016 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8022 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8028 | 1 | — | 0120-giac-3.js |
| sureZeros | 8033 | 5 | — | 0120-giac-3.js |
| farFrom | 8039 | 8 | — | 0120-giac-3.js |
| halfUlp | 8048 | 1 | — | 0120-giac-3.js |
| keptValue | 8056 | 10 | — | 0120-giac-3.js |
| applyUnc | 8068 | 1 | — | 0120-giac-3.js |
| settlePM | 8073 | 1 | — | 0120-giac-3.js |
| settleUnc | 8078 | 23 | — | 0120-giac-3.js |
| pmRight | 8118 | 1 | — | 0120-giac-3.js |
| lossKind | 8119 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8134 | 1 | — | 0120-giac-3.js |
| lossFound | 8138 | 18 | — | 0120-giac-3.js |
| settleLoss | 8158 | 35 | — | 0120-giac-3.js |
| lossPreview | 8195 | 6 | — | 0120-giac-3.js |
| decParts | 8203 | 1 | — | 0120-giac-3.js |
| sigDigits | 8205 | 1 | — | 0120-giac-3.js |
| roundSig | 8207 | 1 | — | 0120-giac-3.js |
| decAgree | 8209 | 1 | — | 0120-giac-3.js |
| curPrecision | 8211 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8215 | 1 | — | 0120-giac-3.js |
| ansBack | 8231 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8249 | 1 | — | 0120-giac-3.js |
| bigGet | 8255 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8258 | 1 | — | 0120-giac-3.js |
| bigTried | 8259 | 1 | — | 0120-giac-3.js |
| hpGet | 8260 | 1 | — | 0120-giac-3.js |
| selUnc | 8264 | 5 | — | 0120-giac-3.js |
| lineUsable | 8270 | 1 | — | 0120-giac-3.js |
| refApprox | 8272 | 7 | — | 0120-giac-3.js |
| refineRefs | 8283 | 36 | — | 0120-giac-3.js |
| askExact | 8325 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8333 | 10 | — | 0120-giac-3.js |
| knowSure | 8345 | 26 | — | 0120-giac-3.js |
| sureRefs | 8372 | 6 | — | 0120-giac-3.js |
| lineAgain | 8383 | 1 | — | 0120-giac-3.js |
| ungrouped | 8384 | 1 | — | 0120-giac-3.js |
| bigExact | 8385 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8426 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8438 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8444 | 4 | — | 0120-giac-3.js |
| insertResult | 8449 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8488 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8497 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8499 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8505 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8506 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8514 | 1 | — | 0120-giac-3.js |
| renderHistory | 8522 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8561 | 4 | — | 0120-giac-3.js |
| drawOlder | 8565 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8580 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8584 | 12 | — | 0120-giac-3.js |
| historyItem | 8597 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8660 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8686 | 16 | — | 0120-giac-3.js |
| oneItems | 8709 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8710 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8711 | 11 | — | 0120-giac-3.js |
| oneLines | 8722 | 14 | — | 0120-giac-3.js |
| edgeFade | 8738 | 6 | — | 0120-giac-3.js |
| fadeSel | 8748 | 1 | — | 0120-giac-3.js |
| fadesIn | 8749 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8762 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8774 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8805 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8857 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8858 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8866 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8901 | 1 | — | 0120-giac-3.js |
| historyMenu | 8902 | 93 | — | 0120-giac-3.js |
| functionOfX | 8998 | 8 | — | 0120-giac-3.js |
| outerParens | 9007 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9026 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9085 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9095 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9105 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9118 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9123 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9135 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9137 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9150 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9153 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9173 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9179 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9180 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9187 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9217 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9218 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9222 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9240 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9358 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9405 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9596 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9658 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9693 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9714 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10828 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10842 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10845 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10851 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10852 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10869 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10873 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10874 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10886 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10896 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10958 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10998 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11131 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11173 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11180 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11181 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11193 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11194 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11195 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11196 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11202 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11228 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11239 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11253 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11321 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11363 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11372 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11381 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11390 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11400 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11416 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11424 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11430 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11446 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11451 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11463 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11464 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11466 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11469 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11475 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11488 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11489 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11491 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11498 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11516 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11527 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11532 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11546 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11562 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11569 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11577 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11578 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11627 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11629 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11676 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11694 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11702 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11723 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11724 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11737 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11753 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11787 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11801 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11808 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11809 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11821 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11826 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11987 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11997 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12015 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12024 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12045 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12051 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12072 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12078 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12088 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12103 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12135 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12140 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12179 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12209 | 4 | — | 0150-a-line-of-the.js |
| layers | 12213 | 17 | — | 0150-a-line-of-the.js |
| panel | 12232 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12277 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12352 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12360 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12377 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12428 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12458 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12485 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12490 | 14 | — | 0160-examples.js |
| runStarter | 12504 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12514 | 1 | — | 0160-examples.js |
| useExample | 12656 | 4 | — | 0160-examples.js |
| openExamples | 12660 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12696 | 8 | — | 0170-catalogs.js |
| readCatalog | 12704 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12758 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12766 | 7 | — | 0170-catalogs.js |
| catName | 12814 | 1 | — | 0170-catalogs.js |
| openCatalog | 12976 | 68 | — | 0170-catalogs.js |
| localName | 13049 | 8 | — | 0170-catalogs.js |
| catalogRow | 13057 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13097 | 6 | — | 0170-catalogs.js |
| argSep | 13105 | 1 | — | 0170-catalogs.js |
| syntaxText | 13106 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13117 | 4 | — | 0170-catalogs.js |
| useItem | 13121 | 5 | — | 0170-catalogs.js |
| unitText | 13164 | 5 | — | 0170-catalogs.js |
| loadSugData | 13169 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13176 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13204 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13220 | 15 | — | 0170-catalogs.js |
| unitsIn | 13237 | 14 | — | 0170-catalogs.js |
| unitNote | 13251 | 1 | — | 0170-catalogs.js |
| conversionChips | 13279 | 13 | — | 0170-catalogs.js |
| nameChips | 13294 | 40 | — | 0170-catalogs.js |
| unitCategory | 13335 | 4 | — | 0170-catalogs.js |
| showSuggest | 13339 | 11 | — | 0170-catalogs.js |
| applySuggest | 13351 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13378 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13420 | 62 | — | 0170-catalogs.js |
| argContext | 13488 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13506 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13543 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13575 | 1 | — | 0180-plot.js |
| topParts | 13577 | 12 | — | 0180-plot.js |
| topEquals | 13590 | 9 | — | 0180-plot.js |
| polarText | 13600 | 1 | — | 0180-plot.js |
| lineItems | 13602 | 28 | — | 0180-plot.js |
| equal2dKey | 13634 | 1 | — | 0180-plot.js |
| equal2dFor | 13635 | 9 | — | 0180-plot.js |
| plotItems | 13644 | 7 | — | 0180-plot.js |
| itemDefines | 13654 | 1 | — | 0180-plot.js |
| boxKind | 13669 | 1 | — | 0180-plot.js |
| tRange | 13671 | 1 | — | 0180-plot.js |
| sampleCurve | 13673 | 28 | — | 0180-plot.js |
| marchCells | 13703 | 48 | — | 0180-plot.js |
| gridAxis | 13751 | 1 | — | 0180-plot.js |
| computeImplicit | 13753 | 50 | — | 0180-plot.js |
| implicitWindow | 13804 | 8 | — | 0180-plot.js |
| shownExpr | 13815 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13827 | 1 | — | 0190-sliders.js |
| fkLetters | 13830 | 4 | — | 0190-sliders.js |
| sliderLetters | 13834 | 10 | — | 0190-sliders.js |
| withSliders | 13845 | 4 | — | 0190-sliders.js |
| sliderOf | 13852 | 9 | — | 0190-sliders.js |
| sliderSet | 13861 | 5 | — | 0190-sliders.js |
| sliderValues | 13866 | 5 | — | 0190-sliders.js |
| sliderShown | 13871 | 1 | — | 0190-sliders.js |
| sliderBox | 13874 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14002 | 22 | — | 0190-sliders.js |
| sliderGif | 14026 | 39 | — | 0190-sliders.js |
| frameWithBand | 14066 | 12 | — | 0190-sliders.js |
| closedCurve | 14080 | 6 | — | 0190-sliders.js |
| selfCrossings | 14092 | 35 | — | 0190-sliders.js |
| crossesItself | 14127 | 40 | — | 0190-sliders.js |
| polarCover | 14176 | 42 | — | 0190-sliders.js |
| overlapShare | 14218 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14258 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14289 | 1 | — | 0190-sliders.js |
| curveValue | 14290 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14311 | 23 | — | 0190-sliders.js |
| computeCurves | 14334 | 12 | — | 0190-sliders.js |
| curvesBox | 14347 | 8 | — | 0190-sliders.js |
| drawCurves | 14355 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14375 | 10 | — | 0190-sliders.js |
| openPlot | 14385 | 212 | — | 0190-sliders.js |
| openPlotWith | 14605 | 30 | — | 0190-sliders.js |
| askEngine | 14640 | 4 | — | 0190-sliders.js |
| askNumber | 14649 | 4 | — | 0190-sliders.js |
| askText | 14655 | 1 | — | 0190-sliders.js |
| withoutC | 14659 | 8 | — | 0190-sliders.js |
| applyPending | 14668 | 45 | — | 0190-sliders.js |
| compute | 14713 | 98 | — | 0190-sliders.js |
| autoView | 14811 | 50 | — | 0190-sliders.js |
| ctlRoom | 14862 | 4 | — | 0190-sliders.js |
| withoutRoom | 14867 | 5 | — | 0190-sliders.js |
| gifRoom | 14873 | 5 | — | 0190-sliders.js |
| niceStep | 14878 | 6 | — | 0190-sliders.js |
| fmt | 14885 | 7 | — | 0190-sliders.js |
| gridValues | 14894 | 8 | — | 0190-sliders.js |
| viewOk | 14903 | 4 | — | 0190-sliders.js |
| draw | 14907 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15018 | 27 | — | 0190-sliders.js |
| shortValue | 15047 | 10 | — | 0190-sliders.js |
| zoom | 15057 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15088 | 134 | — | 0190-sliders.js |
| showPoint | 15222 | 22 | — | 0190-sliders.js |
| setItems | 15245 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15277 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15325 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15326 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15331 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15347 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15351 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15352 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15367 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15396 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15406 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15431 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15492 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15497 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15498 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15500 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15504 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15515 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15526 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15536 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15562 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15580 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15604 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15616 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15625 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15628 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15630 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15638 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15658 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15681 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15689 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15691 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15705 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15731 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15733 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15739 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15754 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15762 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15764 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15784 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15807 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15813 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15820 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15842 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15873 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15879 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15889 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15921 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15941 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15943 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15953 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15971 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 15979 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15986 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16003 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16015 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16028 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16030 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16035 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16041 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16042 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16044 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16045 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16052 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16062 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16070 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16122 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16127 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16135 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16150 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16182 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16250 | 62 | — | 0230-area.js |
| syncAreaBox | 16313 | 8 | — | 0230-area.js |
| setAreaOpen | 16323 | 11 | — | 0230-area.js |
| revToggled | 16336 | 11 | — | 0230-area.js |
| revFailed | 16355 | 6 | — | 0230-area.js |
| revLit | 16361 | 1 | — | 0230-area.js |
| revTo3d | 16362 | 25 | — | 0230-area.js |
| revHint | 16389 | 13 | — | 0230-area.js |
| revReady | 16404 | 7 | — | 0230-area.js |
| buildShapes | 16415 | 27 | — | 0230-area.js |
| buildShapes2d | 16442 | 1 | — | 0230-area.js |
| drawShape2d | 16445 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16457 | 23 | — | 0230-area.js |
| areaG | 16480 | 1 | — | 0230-area.js |
| areaTyped | 16484 | 1 | — | 0230-area.js |
| areaPairChanged | 16485 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16557 | 16 | — | 0230-area.js |
| findCrossings | 16577 | 44 | — | 0230-area.js |
| crossingsOver | 16624 | 12 | — | 0230-area.js |
| niceNumber | 16638 | 14 | — | 0230-area.js |
| short | 16652 | 1 | — | 0230-area.js |
| splitRoots | 16654 | 8 | — | 0230-area.js |
| computeArea | 16665 | 11 | — | 0230-area.js |
| areaNotDrawn | 16677 | 10 | — | 0230-area.js |
| areaKey | 16688 | 4 | — | 0230-area.js |
| showAreaMode | 16692 | 7 | — | 0230-area.js |
| setAreaMode | 16699 | 11 | — | 0230-area.js |
| revealArea | 16711 | 9 | — | 0230-area.js |
| computeAreaOnly | 16721 | 95 | — | 0230-area.js |
| seriesY | 16818 | 11 | — | 0230-area.js |
| drawArea | 16829 | 88 | — | 0230-area.js |
| fmtK | 16918 | 5 | — | 0230-area.js |
| revState | 16924 | 4 | — | 0230-area.js |
| revUndoable | 16928 | 12 | — | 0230-area.js |
| revRestore | 16940 | 7 | — | 0230-area.js |
| revOpen | 16948 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16967 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16968 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16970 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16975 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16987 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 16990 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17003 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17018 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17067 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17074 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17081 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17092 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17115 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17136 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17150 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17160 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17164 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17219 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17221 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17367 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17394 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17485 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17631 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17663 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17676 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17692 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17693 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17695 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17707 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17720 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17727 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17731 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17742 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17948 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17965 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18131 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18149 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18152 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18176 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18196 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18203 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18228 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18241 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18307 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18420 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18455 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18468 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18498 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18520 | 1 | — | 0260-volume.js |
| shapeTo3d | 18522 | 7 | — | 0260-volume.js |
| buildVolume3d | 18529 | 143 | — | 0260-volume.js |
| volumeAuto | 18674 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18686 | 6 | — | 0260-volume.js |
| drawSphere | 18694 | 26 | — | 0260-volume.js |
| clearVolume | 18721 | 8 | — | 0260-volume.js |
| setVolumeShade | 18731 | 15 | — | 0260-volume.js |
| solidNow | 18754 | 7 | — | 0260-volume.js |
| showSolidValues | 18761 | 17 | — | 0260-volume.js |
| solidRefresh | 18779 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18784 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18791 | 30 | — | 0260-volume.js |
| volumeSetup | 18822 | 10 | — | 0260-volume.js |
| realRegion | 18842 | 10 | — | 0260-volume.js |
| findRealRegion | 18852 | 58 | — | 0260-volume.js |
| signChanges | 18911 | 9 | — | 0260-volume.js |
| polar | 18920 | 1 | — | 0260-volume.js |
| regionExpr | 18923 | 6 | — | 0260-volume.js |
| regionNumeric | 18931 | 10 | — | 0260-volume.js |
| regionDigits | 18942 | 1 | — | 0260-volume.js |
| regionExact | 18948 | 1 | — | 0260-volume.js |
| regionIntegral | 18951 | 8 | — | 0260-volume.js |
| aboutValue | 18960 | 1 | — | 0260-volume.js |
| computeVolume | 18963 | 32 | — | 0260-volume.js |
| encOffer | 18998 | 9 | — | 0260-volume.js |
| computeSurface | 19009 | 71 | — | 0260-volume.js |
| encD | 19103 | 1 | — | 0260-volume.js |
| encGrid | 19105 | 5 | — | 0260-volume.js |
| encParts | 19111 | 22 | — | 0260-volume.js |
| encEdge | 19135 | 14 | — | 0260-volume.js |
| nearSimples | 19150 | 12 | — | 0260-volume.js |
| nearSimple | 19162 | 1 | — | 0260-volume.js |
| shiftSq | 19164 | 1 | — | 0260-volume.js |
| encValues | 19166 | 1 | — | 0260-volume.js |
| encRound | 19168 | 39 | — | 0260-volume.js |
| encRect | 19209 | 33 | — | 0260-volume.js |
| encSum | 19244 | 28 | — | 0260-volume.js |
| encNumeric | 19274 | 6 | — | 0260-volume.js |
| encText | 19281 | 12 | — | 0260-volume.js |
| encExpr | 19295 | 13 | — | 0260-volume.js |
| encIntegral | 19310 | 20 | — | 0260-volume.js |
| encRegion | 19333 | 34 | — | 0260-volume.js |
| computeEnclosed | 19368 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19458 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19459 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19472 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19484 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19505 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19507 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19607 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19680 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19697 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19697 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19699 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19707 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19722 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19730 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19736 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19771 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19781 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19793 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19877 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19883 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19892 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19971 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19973 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19982 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20007 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20038 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20104 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20124 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20137 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20148 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20149 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20155 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20213 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20214 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20214 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20215 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20216 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20217 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20218 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20255 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20269 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20270 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20276 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20300 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20309 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20344 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20351 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20354 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20361 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20379 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20386 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20414 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20421 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20426 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20427 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20615 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20628 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20678 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20686 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20702 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20736 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20754 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20755 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20762 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20768 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20780 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20785 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20800 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20819 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20840 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20890 | 10 | — | 0290-3d-plot-1.js |
| labText | 20901 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20904 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20905 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20916 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20931 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20936 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20955 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20970 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20999 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21001 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21003 | 1 | — | 0290-3d-plot-1.js |
| digits | 21005 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21015 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21019 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21026 | 29 | — | 0290-3d-plot-1.js |
| digText | 21056 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21065 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21067 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21069 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21073 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21085 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21165 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21174 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21190 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21197 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21370 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21397 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21426 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21447 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21459 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21472 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21485 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21543 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21546 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21575 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21653 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21684 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21725 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21770 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21777 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21783 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21792 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21797 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21803 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21804 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21805 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21809 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21810 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21811 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21819 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21871 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21895 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21952 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21982 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22015 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22039 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22046 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22105 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22112 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22323 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22342 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22385 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22388 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22389 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22391 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22395 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22401 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22516 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22565 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22585 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22720 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22733 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22790 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22911 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23076 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23119 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23320 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23341 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23343 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23354 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23373 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23404 | 1 | — | 0310-3d-plot-3.js |
| pp | 23406 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23409 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23416 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23426 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23433 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23471 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23511 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23519 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23526 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23556 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23558 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23565 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23582 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23596 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23671 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23786 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23856 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23885 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23938 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23963 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24022 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24034 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24286 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24290 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25077 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25090 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25111 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25142 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25362 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25363 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25365 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25374 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25375 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25377 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25380 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25381 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25387 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25398 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25399 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25412 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25445 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25459 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25479 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25502 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25526 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25546 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25563 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25568 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25574 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25588 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25589 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25606 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25632 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25643 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25667 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25680 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25706 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26246 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26252 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26254 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26273 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26331 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26335 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26341 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26349 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26361 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26563 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26625 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26628 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26631 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26632 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26633 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26659 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26666 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26678 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26687 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26707 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26730 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26736 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26740 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26759 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26797 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26841 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26875 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26877 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26878 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26884 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26886 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26898 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26911 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26923 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26934 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26953 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26966 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26988 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26995 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27007 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27012 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27057 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27085 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27100 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27148 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27368 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27393 | 14 | — | 0380-user-definitions.js |
| noteNames | 27408 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27427 | 8 | — | 0380-user-definitions.js |
| noArgument | 27436 | 1 | — | 0380-user-definitions.js |
| savedForm | 27438 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27443 | 30 | — | 0380-user-definitions.js |
| renameDef | 27477 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27488 | 5 | — | 0380-user-definitions.js |
| defsNow | 27494 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27500 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27516 | 1 | — | 0380-user-definitions.js |
| openDefs | 27517 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27672 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27680 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27699 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27727 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27737 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27738 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27747 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27758 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27768 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27812 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27833 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27845 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27858 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27871 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27872 | 28 | — | 0400-history-search-selection.js |
| selKey | 27905 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27906 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27930 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27955 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27963 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27992 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28000 | 12 | — | 0400-history-search-selection.js |
| selMore | 28012 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28085 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28090 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28102 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28103 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28119 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28128 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28158 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28172 | 7 | — | 0410-memory-keys.js |
| showMemory | 28179 | 10 | — | 0410-memory-keys.js |
| memOp | 28195 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28214 | 1 | — | 0410-memory-keys.js |
| memRecall | 28223 | 3 | — | 0410-memory-keys.js |
| memAdd | 28228 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28298 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28304 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28321 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28326 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28343 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28353 | 5 | — | 0420-what-is-new.js |
| CARDS | 28360 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28368 | 5 | — | 0420-what-is-new.js |
| closeNews | 28375 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28376 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28420 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28443 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28444 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28447 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28458 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28460 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28489 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28499 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28504 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28513 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28563 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28565 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28581 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28590 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28599 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28617 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28639 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28657 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28666 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28683 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28686 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28692 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28701 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28711 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28722 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28747 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28751 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28758 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28779 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28780 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28794 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28800 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28806 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28821 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28925 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28932 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28960 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28966 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28975 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28982 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28989 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28991 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28997 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29002 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29007 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29008 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29009 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29018 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29023 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29034 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29041 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29065 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29068 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29085 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29116 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29123 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29126 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29129 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29133 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29144 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29163 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29385 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29403 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29405 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29413 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29416 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29425 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29432 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29439 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29467 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29468 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29472 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29484 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29498 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29560 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29593 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29681 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29694 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29731 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29733 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29735 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29738 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29745 | 1 | — | 0440-everyday-calculations.js |
| grown | 29748 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29750 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29829 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29831 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29870 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29877 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29879 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29880 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29882 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29882 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29884 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29886 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29889 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29893 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29893 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29895 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29896 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29897 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29899 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29901 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29914 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29918 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29919 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29923 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29982 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29992 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30002 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30100 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30174 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30223 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30300 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30344 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30354 | 55 | — | 0445-everyday-calculations-2.js |
| eraOf | 30413 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30420 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30422 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30442 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30443 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30444 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30446 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30449 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30450 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30496 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30511 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30515 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30521 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30527 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30574 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30590 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30592 | 5 | — | 0460-statistics-1.js |
| statNum | 30598 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30613 | 5 | — | 0460-statistics-1.js |
| statVal | 30622 | 4 | — | 0460-statistics-1.js |
| statPlain | 30634 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30645 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30657 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30669 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30682 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30689 | 4 | — | 0460-statistics-1.js |
| statMedian | 30699 | 1 | — | 0460-statistics-1.js |
| statSum | 30703 | 5 | — | 0460-statistics-1.js |
| statOne | 30709 | 17 | — | 0460-statistics-1.js |
| allSame | 30729 | 1 | — | 0460-statistics-1.js |
| statLine | 30732 | 17 | — | 0460-statistics-1.js |
| statR2 | 30751 | 10 | — | 0460-statistics-1.js |
| statModels | 30762 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30879 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30893 | 1 | — | 0460-statistics-1.js |
| notePut | 30894 | 1 | — | 0460-statistics-1.js |
| noteSum | 30895 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30896 | 21 | — | 0460-statistics-1.js |
| slipKey | 30945 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30947 | 155 | — | 0460-statistics-1.js |
| importDecode | 31117 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31134 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31155 | 7 | — | 0460-statistics-1.js |
| importParse | 31163 | 33 | — | 0460-statistics-1.js |
| importFailText | 31196 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31207 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31222 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31297 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31321 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31327 | 2 | — | 0460-statistics-1.js |
| noteWord | 31331 | 1 | — | 0460-statistics-1.js |
| noteUses | 31333 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31347 | 673 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32025 | 9 | — | 0460-statistics-1.js |
| DISTS | 32035 | 7 | — | 0460-statistics-1.js |
| distCheck | 32044 | 7 | — | 0460-statistics-1.js |
| distPdf | 32052 | 14 | — | 0460-statistics-1.js |
| distMoments | 32087 | 7 | — | 0470-statistics-2.js |
| distRange | 32094 | 8 | — | 0470-statistics-2.js |
| distExpr | 32108 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32125 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32168 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32196 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32212 | 8 | — | 0470-statistics-2.js |
| tickNum | 32220 | 1 | — | 0470-statistics-2.js |
| binStep | 32224 | 10 | — | 0470-statistics-2.js |
| statPoly | 32235 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32256 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32258 | 1 | — | 0470-statistics-2.js |
| statsNow | 32264 | 1 | — | 0470-statistics-2.js |
| statsWith | 32271 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32283 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32306 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32320 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33065 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33069 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33070 | 1 | — | 0470-statistics-2.js |
| unitKind | 33081 | 1 | — | 0470-statistics-2.js |
| convUnits | 33084 | 1 | — | 0470-statistics-2.js |
| unitShort | 33086 | 1 | — | 0470-statistics-2.js |
| unitName | 33088 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33090 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33091 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33093 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33095 | 4 | — | 0470-statistics-2.js |
| plainText | 33105 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33107 | 6 | — | 0470-statistics-2.js |
| currencySign | 33114 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33119 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33121 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33124 | 1 | — | 0470-statistics-2.js |
| unitParts | 33126 | 12 | — | 0470-statistics-2.js |
| unitFind | 33139 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33153 | 33 | — | 0470-statistics-2.js |
| openConverter | 33188 | 5 | — | 0470-statistics-2.js |
| convertPane | 33200 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33207 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33660 | 1 | — | 0480-tools-1.js |
| toolMatches | 33661 | 6 | — | 0480-tools-1.js |
| toolTexts | 33672 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33685 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33694 | 4 | — | 0480-tools-1.js |
| toolMoment | 33703 | 1 | — | 0480-tools-1.js |
| toolCopy | 33704 | 1 | — | 0480-tools-1.js |
| toolKeep | 33705 | 1 | — | 0480-tools-1.js |
| toolMemo | 33707 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33708 | 1 | — | 0480-tools-1.js |
| itApi | 33709 | 8 | — | 0480-tools-1.js |
| loadCAD | 33718 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33724 | 4 | — | 0480-tools-1.js |
| cadApi | 33728 | 12 | — | 0480-tools-1.js |
| openCAD | 33740 | 4 | — | 0480-tools-1.js |
| pickCad | 33746 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33771 | 8 | — | 0480-tools-1.js |
| cadArrived | 33779 | 26 | — | 0480-tools-1.js |
| loadAR | 33806 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33809 | 4 | — | 0480-tools-1.js |
| arApi | 33815 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33822 | 3 | — | 0480-tools-1.js |
| loadTech | 33828 | 4 | — | 0480-tools-1.js |
| jsonOf | 33832 | 1 | — | 0480-tools-1.js |
| techApi | 33833 | 23 | — | 0480-tools-1.js |
| openTech | 33856 | 3 | — | 0480-tools-1.js |
| openToolLine | 33860 | 1 | — | 0480-tools-1.js |
| itKindOf | 33865 | 15 | — | 0480-tools-1.js |
| itWork | 33880 | 4 | — | 0480-tools-1.js |
| itPreview | 33885 | 8 | — | 0480-tools-1.js |
| itCommit | 33894 | 11 | — | 0480-tools-1.js |
| updateItBand | 33908 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33924 | 3 | — | 0480-tools-1.js |
| useTool | 33927 | 11 | — | 0480-tools-1.js |
| toolRow | 33938 | 5 | — | 0480-tools-1.js |
| openTools | 33943 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34009 | 2 | — | 0480-tools-1.js |
| PV | 34012 | 23 | — | 0480-tools-1.js |
| PHYS | 34037 | 144 | — | 0480-tools-1.js |
| sigDigits | 34182 | 8 | — | 0480-tools-1.js |
| sigRound | 34192 | 13 | — | 0480-tools-1.js |
| unitShow | 34206 | 1 | — | 0480-tools-1.js |
| supNum | 34207 | 1 | — | 0480-tools-1.js |
| unitDim | 34210 | 8 | — | 0480-tools-1.js |
| closedExpr | 34221 | 1 | — | 0480-tools-1.js |
| physValue | 34222 | 16 | — | 0480-tools-1.js |
| physParse | 34239 | 6 | — | 0480-tools-1.js |
| physSolve | 34251 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34298 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34495 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34496 | 1 | — | 0480-tools-1.js |
| prRng | 34499 | 5 | — | 0480-tools-1.js |
| prGcd | 34504 | 1 | — | 0480-tools-1.js |
| prQ | 34505 | 1 | — | 0480-tools-1.js |
| prQtext | 34506 | 1 | — | 0480-tools-1.js |
| prPoly | 34509 | 9 | — | 0480-tools-1.js |
| prMake | 34519 | 75 | — | 0480-tools-1.js |
| prSteps | 34595 | 1 | — | 0480-tools-1.js |
| prAsk | 34596 | 6 | — | 0480-tools-1.js |
| prAnswer | 34603 | 8 | — | 0480-tools-1.js |
| prParts | 34612 | 7 | — | 0480-tools-1.js |
| prJudge | 34620 | 23 | — | 0480-tools-1.js |
| prHint | 34644 | 11 | — | 0480-tools-1.js |
| prRedo | 34655 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34656 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34657 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34661 | 2 | — | 0480-tools-1.js |
| prIsIT | 34663 | 1 | — | 0480-tools-1.js |
| prSub | 34664 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34665 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34666 | 76 | — | 0480-tools-1.js |
| prAskIT | 34742 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34768 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34780 | 18 | — | 0480-tools-1.js |
| prHintIT | 34799 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34827 | 32 | — | 0480-tools-1.js |
| itGoName | 34975 | 6 | — | 0490-tools-2.js |
| itGo | 34981 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34986 | 23 | — | 0490-tools-2.js |
| openITIndex | 35009 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35023 | 13 | — | 0490-tools-2.js |
| prPrint | 35036 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35046 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35156 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35240 | 1 | — | 0490-tools-2.js |
| cardOf | 35249 | 1 | — | 0490-tools-2.js |
| levelName | 35250 | 1 | — | 0490-tools-2.js |
| openLearn | 35251 | 30 | — | 0490-tools-2.js |
| cardGraph | 35282 | 37 | — | 0490-tools-2.js |
| cardExample | 35323 | 18 | — | 0490-tools-2.js |
| cardSection | 35341 | 1 | — | 0490-tools-2.js |
| symLearned | 35358 | 1 | — | 0490-tools-2.js |
| symDictInto | 35359 | 25 | — | 0490-tools-2.js |
| symExample | 35388 | 7 | — | 0490-tools-2.js |
| symSlider | 35396 | 28 | — | 0490-tools-2.js |
| openSymCard | 35425 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35452 | 33 | — | 0490-tools-2.js |
| openCard | 35486 | 34 | — | 0490-tools-2.js |
| autoArgs | 35521 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35522 | 27 | — | 0490-tools-2.js |
| keyWhere | 35553 | 8 | — | 0490-tools-2.js |
| howShown | 35561 | 1 | — | 0490-tools-2.js |
| howGo | 35562 | 1 | — | 0490-tools-2.js |
| howRow | 35563 | 9 | — | 0490-tools-2.js |
| cardForLine | 35573 | 24 | — | 0490-tools-2.js |
| cardKeys | 35598 | 1 | — | 0490-tools-2.js |
| cardHow | 35603 | 7 | — | 0490-tools-2.js |
| lsE | 35611 | 1 | — | 0490-tools-2.js |
| lsS | 35612 | 1 | — | 0490-tools-2.js |
| ownText | 35614 | 1 | — | 0490-tools-2.js |
| lessonFill | 35625 | 10 | — | 0490-tools-2.js |
| prHow | 35637 | 1 | — | 0490-tools-2.js |
| unitSheet | 35640 | 10 | — | 0490-tools-2.js |
| newestLine | 35653 | 1 | — | 0490-tools-2.js |
| openToolId | 35654 | 1 | — | 0490-tools-2.js |
| open3dTry | 35655 | 7 | — | 0490-tools-2.js |
| needLine | 35662 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35663 | 36 | — | 0490-tools-2.js |
| openAppCard | 35699 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35718 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35723 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35731 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35743 | 8 | — | 0500-lists.js |
| openLists | 35751 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35775 | 2 | — | 0510-result-actions.js |
| copyActs | 35777 | 1 | — | 0510-result-actions.js |
| valueSheet | 35778 | 6 | — | 0510-result-actions.js |
| resultSheet | 35792 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35805 | 7 | — | 0510-result-actions.js |
| keepResult | 35819 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35994 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36202 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36245 | 1 | — | 0520-settings.js |
| updateChips | 36246 | 12 | — | 0520-settings.js |
| fitBar | 36266 | 6 | — | 0520-settings.js |
| fitEntry | 36291 | 27 | — | 0520-settings.js |
| fieldInSight | 36320 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36330 | 10 | — | 0520-settings.js |
| precisionOther | 36341 | 6 | — | 0520-settings.js |
| cycle | 36347 | 7 | — | 0520-settings.js |
| quickNow | 36358 | 1 | — | 0520-settings.js |
| quickSheet | 36359 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36381 | 6 | — | 0520-settings.js |
| saveSettings | 36392 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36410 | 5 | — | 0530-about.js |
| shareApp | 36416 | 6 | — | 0530-about.js |
| sendFeedback | 36424 | 9 | — | 0530-about.js |
| openAbout | 36433 | 51 | — | 0530-about.js |
| loadLicenses | 36485 | 10 | — | 0530-about.js |
| openLicenses | 36495 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36524 | 1 | — | 0540-pro.js |
| proPrompt | 36530 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36567 | 5 | — | 0540-pro.js |
| openTerms | 36575 | 1 | — | 0540-pro.js |
| cautionLine | 36581 | 4 | — | 0540-pro.js |
| joinSentences | 36586 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36591 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36603 | 1 | — | 0540-pro.js |
| PRO_LINE | 36605 | 24 | — | 0540-pro.js |
| PRO_INFO | 36630 | 32 | — | 0540-pro.js |
| proFeatures | 36666 | 7 | — | 0540-pro.js |
| proIco | 36696 | 6 | — | 0540-pro.js |
| freeFeatures | 36703 | 6 | — | 0540-pro.js |
| openPro | 36709 | 7 | — | 0540-pro.js |
| proStrip | 36720 | 18 | — | 0540-pro.js |
| fillPro | 36738 | 78 | — | 0540-pro.js |
| buyPro | 36816 | 4 | — | 0540-pro.js |
| restorePro | 36820 | 5 | — | 0540-pro.js |
| proChanged | 36826 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36842 | 30 | — | 0550-export.js |
| plainNumber | 36877 | 4 | — | 0550-export.js |
| clearHistImport | 36889 | 4 | histImport | 0550-export.js |
| importHistory | 36893 | 6 | histImport | 0550-export.js |
| csvContext | 36914 | 6 | — | 0550-export.js |
| readContext | 36920 | 13 | — | 0550-export.js |
| mapSnapshot | 36933 | 1 | — | 0550-export.js |
| fitFormOk | 36938 | 1 | — | 0550-export.js |
| histArith | 36939 | 1 | — | 0550-export.js |
| histValueOk | 36940 | 1 | — | 0550-export.js |
| saysExact | 36943 | 1 | — | 0550-export.js |
| keptValueOk | 36944 | 1 | — | 0550-export.js |
| histDec | 36952 | 1 | — | 0550-export.js |
| histKindCell | 36960 | 1 | — | 0550-export.js |
| histValueCell | 36968 | 1 | — | 0550-export.js |
| histSolFits | 36971 | 9 | — | 0550-export.js |
| histValueFits | 36983 | 21 | — | 0550-export.js |
| histToolFromFile | 37008 | 15 | — | 0550-export.js |
| exprForm | 37027 | 1 | — | 0550-export.js |
| histKeyExpr | 37028 | 1 | — | 0550-export.js |
| histFromComma | 37030 | 7 | — | 0550-export.js |
| histFromFile | 37041 | 6 | — | 0550-export.js |
| histExprFromFile | 37050 | 4 | — | 0550-export.js |
| histMinute | 37056 | 1 | — | 0550-export.js |
| histFileSame | 37069 | 23 | — | 0550-export.js |
| histAnswerKey | 37095 | 6 | — | 0550-export.js |
| histSameLine | 37104 | 2 | — | 0550-export.js |
| renumberRead | 37110 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37125 | 6 | — | 0550-export.js |
| parseHistoryFile | 37132 | 94 | — | 0550-export.js |
| histCsvKey | 37251 | 1 | — | 0550-export.js |
| readHistoryFile | 37260 | 85 | histPinned | 0550-export.js |
| historyFileText | 37349 | 1 | — | 0550-export.js |
| exportHistory | 37352 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37383 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37388 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37396 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37406 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37412 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37421 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37439 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37469 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37492 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37499 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37536 | 7 | — | 0570-back-pause.js |
| resetKeys | 37547 | 5 | — | 0570-back-pause.js |
| resetSheet | 37552 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37577 | 12 | — | 0570-back-pause.js |
| undoReady | 37591 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37595 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37597 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37600 | 7 | — | 0570-back-pause.js |
| resetAll | 37607 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37637 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37646 | 23 | — | 0570-back-pause.js |
| defsOf | 37669 | 1 | — | 0570-back-pause.js |
| namesGone | 37671 | 10 | — | 0570-back-pause.js |
| putBackLater | 37684 | 7 | — | 0570-back-pause.js |
| lostSheet | 37693 | 10 | — | 0570-back-pause.js |
| resetUndo | 37703 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37764 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37773 | 4 | — | 0570-back-pause.js |
| plainObj | 37777 | 1 | — | 0570-back-pause.js |
| keptInner | 37779 | 1 | — | 0570-back-pause.js |
| nameOk | 37781 | 1 | — | 0570-back-pause.js |
| textOk | 37782 | 1 | — | 0570-back-pause.js |
| defVarOk | 37783 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37784 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37787 | 2 | — | 0570-back-pause.js |
| backupValue | 37790 | 57 | — | 0570-back-pause.js |
| backupCheck | 37850 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37899 | 4 | — | 0570-back-pause.js |
| utf8Size | 37924 | 10 | — | 0570-back-pause.js |
| megabytes | 37934 | 1 | — | 0570-back-pause.js |
| groupedInt | 37935 | 1 | — | 0570-back-pause.js |
| backupOver | 37937 | 35 | — | 0570-back-pause.js |
| backupData | 37973 | 24 | — | 0570-back-pause.js |
| backupExport | 37997 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38034 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38048 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38066 | 13 | — | 0570-back-pause.js |
| backupArrived | 38080 | 7 | — | 0570-back-pause.js |
| backupSheet | 38088 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38118 | 1 | — | 0570-back-pause.js |
| defineEach | 38120 | 13 | — | 0570-back-pause.js |
| backupApply | 38133 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38184 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38185 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38218 | 3 | — | 0580-boot.js |
| activeSkin | 38221 | 1 | — | 0580-boot.js |
| skinFace | 38223 | 6 | — | 0580-boot.js |
| openSettingAt | 38230 | 8 | — | 0580-boot.js |
| openThemes | 38239 | 5 | — | 0580-boot.js |
| closeSkinTip | 38249 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38250 | 21 | skinTip | 0580-boot.js |
| tellBars | 38274 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38284 | 7 | — | 0580-boot.js |
| addKeyHint | 38292 | 4 | — | 0580-boot.js |
| syncKeyHints | 38296 | 6 | — | 0580-boot.js |
| fitKeyHints | 38304 | 13 | — | 0580-boot.js |
| applyTheme | 38318 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38349 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38374 | 19 | — | 0580-boot.js |
| chooseLanguage | 38396 | 5 | — | 0580-boot.js |
| langAutoLabel | 38402 | 5 | — | 0580-boot.js |
| langAutoNote | 38407 | 1 | — | 0580-boot.js |
| setLanguage | 38408 | 25 | — | 0580-boot.js |
| boot | 38457 | 29 | — | 0580-boot.js |
| startupMark | 38491 | 8 | — | 0580-boot.js |
| startEngine | 38499 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
