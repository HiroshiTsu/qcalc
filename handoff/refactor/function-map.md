# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,378、ページの関数の一番上の関数 1,807、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24789 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32966 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31984 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26209 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5769 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33883 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24533 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27663 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29787 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14858 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36741 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18241 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26878 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23618 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9743 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20924 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35033 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22611 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21696 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18464 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12261 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23410 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31577 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28092 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19028 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34728 | 146 | tools | 0480-tools-1.js |
| revShells | 17720 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17984 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5065 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15562 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12431 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1893 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2888 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1714 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11485 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1900 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2393 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28273 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8858 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2855 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28386 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31856 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1897 | 57 | 2 | keepLine, releaseKept |
| histSel | 1874 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1902 | 8 | 2 | liveCell, liveCellOff |
| page | 2184 | 8 | 2 | setPage, settingsChanged |
| sugData | 13600 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1876 | 5 | 2 | memAdd, memOp |
| backupTip | 38940 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1874 | 4 | 2 | closeNews, showNews |
| fromBand | 1903 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5691 | 4 | 2 | commit, commitWork |
| stopping | 5691 | 4 | 2 | commit, commitWork |
| ansLater | 571 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39005 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 349 | 2 | 2 | hideToast, toast |
| histQuery | 1874 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1902 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1973 | 2 | 2 | autoFold, foldKeys |
| refitT | 869 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 954 | 1 | 2 | openSettings, saveSettings |
| livePending | 1901 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3610 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5691 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12920 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13600 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37634 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38248 | 1 | 2 | fileSaved, saveText |
| S | 919 | 81 | 1 | openSettings |
| NF | 986 | 46 | 1 | applyNumFmt |
| commaMode | 986 | 30 | 1 | applyNumFmt |
| engineReady | 3610 | 11 | 1 | startEngine |
| ansNos | 1732 | 10 | 1 | setAnsNos |
| PRO | 1272 | 6 | 1 | proChanged |
| dualKeys | 2393 | 6 | 1 | applyDualKeys |
| keysFolded | 2437 | 6 | 1 | foldKeys |
| rpnKeys | 2348 | 5 | 1 | buildKeypad |
| histTouching | 1916 | 4 | 1 | histTouchEnd |
| digitsSeen | 29203 | 4 | 1 | digitsMark |
| histReveal | 1906 | 3 | 1 | revealHistLine |
| pinch | 2033 | 3 | 1 | bindPinch |
| engineName | 37146 | 3 | 1 | startEngine |
| ansFromPage | 581 | 2 | 1 | setAnsFromPage |
| liveRes | 1901 | 2 | 1 | showPreview |
| progEl | 2565 | 2 | 1 | progBand |
| rpnEl | 2765 | 2 | 1 | rpnPaint |
| previewTimer | 3610 | 2 | 1 | exprChanged |
| busyTimer | 5691 | 2 | 1 | commitWork |
| flashTimer | 6062 | 2 | 1 | flashRecorded |
| iRad | 15973 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 339 | 1 | — | 0020-helpers.js |
| trf | 342 | 1 | — | 0020-helpers.js |
| vibrate | 347 | 1 | — | 0020-helpers.js |
| toast | 352 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 381 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 386 | 7 | toastTimer | 0020-helpers.js |
| copyText | 395 | 4 | — | 0020-helpers.js |
| openUrl | 399 | 4 | — | 0020-helpers.js |
| manualLang | 413 | 1 | — | 0020-helpers.js |
| manualUrl | 414 | 1 | — | 0020-helpers.js |
| manualPdf | 415 | 1 | — | 0020-helpers.js |
| loadManual | 416 | 11 | — | 0020-helpers.js |
| openManualWeb | 428 | 4 | — | 0020-helpers.js |
| openManual | 433 | 13 | — | 0020-helpers.js |
| renderManual | 446 | 33 | — | 0020-helpers.js |
| manualGo | 479 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 537 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 587 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 847 | 1 | — | 0040-settings.js |
| clampText | 848 | 1 | — | 0040-settings.js |
| textFactor | 849 | 1 | — | 0040-settings.js |
| textScale | 850 | 1 | — | 0040-settings.js |
| histScale | 851 | 1 | — | 0040-settings.js |
| wrapMode | 859 | 1 | — | 0040-settings.js |
| wrapChars | 860 | 1 | — | 0040-settings.js |
| applyWrap | 861 | 5 | — | 0040-settings.js |
| applyTextSize | 871 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 887 | 5 | refitT | 0040-settings.js |
| setTextFactor | 894 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 968 | 4 | — | 0050-number-format.js |
| localeFormat | 975 | 11 | — | 0050-number-format.js |
| groupLike | 993 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1008 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1047 | 14 | — | 0050-number-format.js |
| isDigit | 1061 | 1 | — | 0050-number-format.js |
| ungroupDots | 1067 | 5 | — | 0050-number-format.js |
| unApart | 1075 | 1 | — | 0050-number-format.js |
| toInternal | 1076 | 12 | — | 0050-number-format.js |
| basedPoint | 1089 | 1 | — | 0050-number-format.js |
| toDisplay | 1094 | 1 | — | 0050-number-format.js |
| answerDisplay | 1096 | 1 | — | 0050-number-format.js |
| withSigns | 1097 | 7 | — | 0050-number-format.js |
| displayed | 1104 | 8 | — | 0050-number-format.js |
| mathSource | 1129 | 13 | — | 0050-number-format.js |
| commaMath | 1143 | 17 | — | 0050-number-format.js |
| decSign | 1161 | 1 | — | 0050-number-format.js |
| digitSpaces | 1173 | 27 | — | 0050-number-format.js |
| groupedRun | 1203 | 11 | — | 0050-number-format.js |
| barsProblem | 1217 | 5 | — | 0050-number-format.js |
| formatProblem | 1223 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1273 | 8 | — | 0060-pro.js |
| proOffered | 1281 | 1 | — | 0060-pro.js |
| hasPro | 1282 | 1 | — | 0060-pro.js |
| proGate | 1353 | 6 | — | 0060-pro.js |
| maxPrecision | 1359 | 1 | — | 0060-pro.js |
| try3dLeft | 1369 | 4 | — | 0060-pro.js |
| can3d | 1373 | 1 | — | 0060-pro.js |
| may3d | 1375 | 1 | — | 0060-pro.js |
| open3dOk | 1377 | 6 | — | 0060-pro.js |
| startTry3d | 1383 | 6 | — | 0060-pro.js |
| endTry3d | 1390 | 7 | — | 0060-pro.js |
| showTry3d | 1397 | 1 | — | 0060-pro.js |
| trycadLeft | 1402 | 1 | — | 0060-pro.js |
| trycadMark | 1406 | 1 | — | 0060-pro.js |
| trycadWasOn | 1407 | 1 | — | 0060-pro.js |
| cadOk | 1408 | 12 | — | 0060-pro.js |
| endTrycad | 1420 | 6 | — | 0060-pro.js |
| left3d | 1428 | 6 | — | 0060-pro.js |
| reviewApi | 1458 | 4 | — | 0060-pro.js |
| reviewRec | 1462 | 1 | — | 0060-pro.js |
| installTime | 1470 | 6 | — | 0060-pro.js |
| reviewWhy | 1477 | 22 | — | 0060-pro.js |
| reviewMoment | 1500 | 6 | — | 0060-pro.js |
| askReview | 1506 | 6 | — | 0060-pro.js |
| reviewNote | 1512 | 1 | — | 0060-pro.js |
| noteUse | 1518 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1523 | 9 | — | 0060-pro.js |
| reviewDone | 1533 | 7 | — | 0060-pro.js |
| decimalsOnly | 1547 | 1 | — | 0060-pro.js |
| withFraction | 1549 | 1 | — | 0060-pro.js |
| optsFor | 1550 | 4 | — | 0060-pro.js |
| addNotes | 1557 | 4 | — | 0060-pro.js |
| exactBeside | 1564 | 4 | — | 0060-pro.js |
| plainerForms | 1568 | 19 | — | 0060-pro.js |
| engineOpts | 1587 | 7 | — | 0060-pro.js |
| timeLimit | 1619 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1637 | 14 | — | 0070-history.js |
| histLineCheck | 1679 | 16 | — | 0070-history.js |
| validAnsNo | 1695 | 1 | — | 0070-history.js |
| histNoOf | 1713 | 1 | — | 0070-history.js |
| numberLines | 1716 | 6 | histNo | 0070-history.js |
| ansSkip | 1731 | 1 | — | 0070-history.js |
| setAnsNos | 1740 | 4 | ansNos | 0070-history.js |
| ansOf | 1746 | 13 | — | 0070-history.js |
| ansFollowHistory | 1761 | 9 | — | 0070-history.js |
| ansOfNow | 1771 | 7 | — | 0070-history.js |
| keepAsAns | 1780 | 15 | — | 0070-history.js |
| ansAgain | 1795 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1818 | 6 | — | 0070-history.js |
| ansNowAt | 1825 | 6 | — | 0070-history.js |
| toAsk | 1846 | 1 | — | 0070-history.js |
| askUses | 1847 | 16 | — | 0070-history.js |
| saveHistoryNow | 1864 | 1 | — | 0070-history.js |
| trimHistory | 1867 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1927 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1933 | 1 | — | 0080-elements-1.js |
| histUser | 1934 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1935 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1961 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1976 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1987 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2009 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2015 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2034 | 1 | — | 0080-elements-1.js |
| pinchApply | 2037 | 9 | — | 0080-elements-1.js |
| freezeLong | 2050 | 9 | — | 0080-elements-1.js |
| thawLong | 2059 | 1 | — | 0080-elements-1.js |
| bindPinch | 2060 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2170 | 1 | — | 0080-elements-1.js |
| makeKey | 2209 | 46 | — | 0080-elements-1.js |
| bindPress | 2258 | 25 | — | 0080-elements-1.js |
| openVarPop | 2286 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2298 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2304 | 1 | — | 0080-elements-1.js |
| symPage | 2308 | 23 | — | 0080-elements-1.js |
| symFields | 2332 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2349 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2395 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2418 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2419 | 12 | — | 0080-elements-1.js |
| foldKeys | 2438 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2454 | 35 | — | 0080-elements-1.js |
| setPage | 2489 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2502 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2515 | 9 | — | 0080-elements-1.js |
| progOn | 2535 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2536 | 4 | — | 0080-elements-1.js |
| progType | 2541 | 7 | — | 0080-elements-1.js |
| progInt | 2549 | 5 | — | 0080-elements-1.js |
| progParts | 2554 | 11 | — | 0080-elements-1.js |
| progBand | 2566 | 10 | progEl | 0080-elements-1.js |
| progSave | 2576 | 1 | — | 0080-elements-1.js |
| rpnClean | 2592 | 10 | — | 0080-elements-1.js |
| rpnItem | 2603 | 8 | — | 0080-elements-1.js |
| rpnLine | 2612 | 1 | — | 0080-elements-1.js |
| rpnFill | 2614 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2621 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2628 | 1 | — | 0080-elements-1.js |
| rpnSave | 2630 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2631 | 1 | — | 0080-elements-1.js |
| rpnKey | 2635 | 7 | — | 0080-elements-1.js |
| rpnArg | 2645 | 14 | — | 0080-elements-1.js |
| rpnWork | 2662 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2672 | 1 | — | 0080-elements-1.js |
| rpnTake | 2673 | 16 | — | 0080-elements-1.js |
| rpnOp | 2689 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2714 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2725 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2736 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2742 | 7 | — | 0080-elements-1.js |
| rpnShown | 2753 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2766 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2795 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2798 | 6 | — | 0080-elements-1.js |
| progRefresh | 2805 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2810 | 37 | — | 0080-elements-1.js |
| offerUndo | 2856 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2861 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2879 | 6 | — | 0080-elements-1.js |
| nfOpts | 2889 | 1 | — | 0080-elements-1.js |
| tgt | 2893 | 1 | — | 0080-elements-1.js |
| boxed | 2893 | 1 | — | 0080-elements-1.js |
| targetChanged | 2896 | 1 | — | 0080-elements-1.js |
| boxSelected | 2898 | 1 | — | 0080-elements-1.js |
| stepOver | 2900 | 1 | — | 0080-elements-1.js |
| insert | 2901 | 34 | — | 0080-elements-1.js |
| naturalKey | 2940 | 17 | — | 0080-elements-1.js |
| naturalMove | 2959 | 11 | — | 0080-elements-1.js |
| mlOn | 2978 | 1 | — | 0080-elements-1.js |
| mlSetup | 2989 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3020 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3022 | 1 | — | 0080-elements-1.js |
| mlFromField | 3026 | 22 | — | 0080-elements-1.js |
| mlPlain | 3048 | 5 | — | 0080-elements-1.js |
| mlChanged | 3055 | 9 | — | 0080-elements-1.js |
| mlText | 3064 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3065 | 2 | — | 0080-elements-1.js |
| mlWords | 3068 | 5 | — | 0080-elements-1.js |
| mlInsert | 3074 | 14 | — | 0080-elements-1.js |
| mlAction | 3089 | 8 | — | 0080-elements-1.js |
| action | 3097 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3187 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3306 | 14 | — | 0080-elements-1.js |
| autosize | 3320 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3342 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3349 | 15 | — | 0080-elements-1.js |
| revealX | 3364 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3387 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3422 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3423 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3459 | 1 | — | 0086-key-modes.js |
| kmParen | 3461 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3467 | 5 | — | 0086-key-modes.js |
| kmBuild | 3472 | 12 | — | 0086-key-modes.js |
| firstModes | 3485 | 5 | — | 0086-key-modes.js |
| kmTitle | 3490 | 1 | — | 0086-key-modes.js |
| kmChoose | 3491 | 5 | — | 0086-key-modes.js |
| kmSet | 3496 | 4 | — | 0086-key-modes.js |
| kmSync | 3501 | 23 | — | 0086-key-modes.js |
| kmLeave | 3525 | 1 | — | 0086-key-modes.js |
| focusExpr | 3526 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3540 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3559 | 9 | — | 0090-elements-2.js |
| givenExpr | 3575 | 25 | — | 0090-elements-2.js |
| normalizeField | 3600 | 7 | — | 0090-elements-2.js |
| noteField | 3617 | 9 | — | 0090-elements-2.js |
| stepField | 3626 | 13 | — | 0090-elements-2.js |
| syncTyping | 3641 | 1 | — | 0090-elements-2.js |
| exprChanged | 3642 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3663 | 1 | — | 0090-elements-2.js |
| asRead | 3664 | 1 | — | 0090-elements-2.js |
| treeProblem | 3666 | 23 | — | 0090-elements-2.js |
| isOpen | 3690 | 1 | — | 0090-elements-2.js |
| updateMathView | 3694 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3727 | 9 | — | 0090-elements-2.js |
| mathMarks | 3739 | 9 | — | 0090-elements-2.js |
| naturalSource | 3754 | 8 | — | 0090-elements-2.js |
| revealAt | 3762 | 10 | — | 0090-elements-2.js |
| revealIn | 3773 | 5 | — | 0090-elements-2.js |
| inputNotes | 3824 | 72 | — | 0090-elements-2.js |
| withNotes | 3898 | 10 | — | 0090-elements-2.js |
| previewFor | 3910 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3935 | 9 | — | 0090-elements-2.js |
| previewRefs | 3947 | 9 | — | 0090-elements-2.js |
| stopPreview | 3958 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3959 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3998 | 17 | — | 0090-elements-2.js |
| resultOf | 4017 | 1 | — | 0090-elements-2.js |
| shownText | 4018 | 6 | — | 0090-elements-2.js |
| displayResult | 4024 | 7 | — | 0090-elements-2.js |
| typedAgain | 4035 | 5 | — | 0090-elements-2.js |
| copyResultText | 4040 | 5 | — | 0090-elements-2.js |
| latexOf | 4048 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4082 | 20 | — | 0090-elements-2.js |
| ungroupText | 4104 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4110 | 4 | — | 0090-elements-2.js |
| resultText | 4114 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4125 | 40 | — | 0090-elements-2.js |
| supText | 4178 | 1 | — | 0090-elements-2.js |
| topApprox | 4180 | 13 | — | 0090-elements-2.js |
| answerWords | 4196 | 6 | — | 0090-elements-2.js |
| resultLines | 4203 | 7 | — | 0090-elements-2.js |
| hasUnits | 4211 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4219 | 7 | — | 0090-elements-2.js |
| numberNodes | 4229 | 41 | — | 0090-elements-2.js |
| plainInto | 4271 | 14 | — | 0090-elements-2.js |
| groupText | 4291 | 14 | — | 0090-elements-2.js |
| mathWords | 4309 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4373 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4404 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4441 | 7 | — | 0090-elements-2.js |
| showResult | 4448 | 20 | — | 0090-elements-2.js |
| showReply | 4468 | 1 | — | 0090-elements-2.js |
| fitLines | 4471 | 34 | — | 0090-elements-2.js |
| isMathWord | 4508 | 1 | — | 0090-elements-2.js |
| mathResult | 4511 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4722 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4723 | 6 | — | 0090-elements-2.js |
| argName | 4809 | 8 | — | 0090-elements-2.js |
| argNames | 4817 | 1 | — | 0090-elements-2.js |
| kindText | 4818 | 7 | — | 0090-elements-2.js |
| localMessage | 4827 | 16 | — | 0090-elements-2.js |
| sayable | 4851 | 1 | — | 0090-elements-2.js |
| POLE | 4852 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4853 | 1 | — | 0090-elements-2.js |
| typedCall | 4855 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4859 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4870 | 1 | — | 0100-giac-1.js |
| casKind | 4874 | 4 | — | 0100-giac-1.js |
| lateReply | 4878 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4880 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4893 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4894 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4904 | 7 | — | 0100-giac-1.js |
| casHint | 4912 | 13 | — | 0100-giac-1.js |
| casLoad | 4928 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4932 | 9 | — | 0100-giac-1.js |
| casFailText | 4943 | 1 | — | 0100-giac-1.js |
| casPlain | 4950 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4951 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4956 | 6 | — | 0100-giac-1.js |
| casChecks | 4965 | 1 | — | 0100-giac-1.js |
| casSame | 4966 | 1 | — | 0100-giac-1.js |
| casClose | 4966 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4967 | 1 | — | 0100-giac-1.js |
| casCheck | 4967 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4974 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5004 | 21 | — | 0100-giac-1.js |
| casAngled | 5030 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5036 | 16 | — | 0100-giac-1.js |
| casSigned | 5055 | 9 | — | 0100-giac-1.js |
| casTry | 5065 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5213 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5236 | 65 | — | 0100-giac-1.js |
| whyNone | 5302 | 6 | — | 0100-giac-1.js |
| topArgs | 5309 | 10 | — | 0100-giac-1.js |
| orderNote | 5321 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5324 | 1 | — | 0100-giac-1.js |
| engineForm | 5325 | 1 | — | 0100-giac-1.js |
| exactAgain | 5336 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5347 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5385 | 15 | — | 0100-giac-1.js |
| quantityName | 5400 | 1 | — | 0100-giac-1.js |
| dimText | 5402 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5414 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5424 | 11 | — | 0100-giac-1.js |
| targetOf | 5436 | 19 | — | 0100-giac-1.js |
| dimSum | 5456 | 1 | — | 0100-giac-1.js |
| powersOf | 5457 | 1 | — | 0100-giac-1.js |
| sourceOf | 5459 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5478 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5479 | 1 | — | 0100-giac-1.js |
| otherKind | 5480 | 1 | — | 0100-giac-1.js |
| nearKind | 5483 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5541 | 25 | — | 0100-giac-1.js |
| showPreview | 5574 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5586 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5587 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5588 | 39 | — | 0100-giac-1.js |
| inchHint | 5630 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5644 | 1 | — | 0100-giac-1.js |
| symbolNote | 5647 | 21 | — | 0100-giac-1.js |
| inNote | 5669 | 4 | — | 0100-giac-1.js |
| inchNote | 5673 | 10 | — | 0100-giac-1.js |
| cutMessage | 5684 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5706 | 1 | — | 0100-giac-1.js |
| fieldStep | 5707 | 1 | — | 0100-giac-1.js |
| later | 5708 | 1 | — | 0100-giac-1.js |
| waits | 5709 | 1 | — | 0100-giac-1.js |
| commit | 5730 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5749 | 5 | — | 0100-giac-1.js |
| unanswered | 5756 | 7 | — | 0100-giac-1.js |
| exactCame | 5766 | 3 | — | 0100-giac-1.js |
| commitWork | 5769 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6054 | 1 | — | 0100-giac-1.js |
| keptStale | 6055 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6059 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6063 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6073 | 12 | — | 0100-giac-1.js |
| keepLine | 6085 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6126 | 20 | — | 0100-giac-1.js |
| releaseKept | 6148 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6180 | 1 | — | 0100-giac-1.js |
| keptCut | 6187 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6238 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6263 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6296 | 16 | — | 0100-giac-1.js |
| definitionKept | 6314 | 23 | — | 0100-giac-1.js |
| definitionMade | 6337 | 11 | — | 0100-giac-1.js |
| setInput | 6348 | 12 | — | 0100-giac-1.js |
| hasAns | 6366 | 1 | — | 0110-giac-2.js |
| ansResolved | 6367 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6388 | 7 | — | 0110-giac-2.js |
| announce | 6420 | 7 | — | 0110-giac-2.js |
| formBoxes | 6453 | 1 | — | 0110-giac-2.js |
| cfRow | 6455 | 1 | — | 0110-giac-2.js |
| cfCol | 6456 | 1 | — | 0110-giac-2.js |
| cfOp | 6457 | 1 | — | 0110-giac-2.js |
| cfBig | 6458 | 1 | — | 0110-giac-2.js |
| cfT | 6459 | 1 | — | 0110-giac-2.js |
| cfLbl | 6460 | 1 | — | 0110-giac-2.js |
| textWidth | 6560 | 1 | — | 0110-giac-2.js |
| cfTeX | 6562 | 1 | — | 0110-giac-2.js |
| renderTeX | 6563 | 4 | — | 0110-giac-2.js |
| scanBox | 6571 | 11 | — | 0110-giac-2.js |
| boxText | 6583 | 5 | — | 0110-giac-2.js |
| asUnknown | 6591 | 5 | — | 0110-giac-2.js |
| formUnknown | 6599 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6601 | 9 | — | 0110-giac-2.js |
| formVar | 6611 | 5 | — | 0110-giac-2.js |
| formValue | 6616 | 10 | — | 0110-giac-2.js |
| eqNames | 6627 | 4 | — | 0110-giac-2.js |
| countEq | 6631 | 1 | — | 0110-giac-2.js |
| formProblems | 6633 | 36 | — | 0110-giac-2.js |
| formMissing | 6670 | 9 | — | 0110-giac-2.js |
| openForm | 6680 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6803 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6865 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6889 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6939 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6943 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6978 | 7 | — | 0110-giac-2.js |
| showCellPos | 6985 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6990 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7019 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7029 | 1 | — | 0110-giac-2.js |
| buildEquations | 7030 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7064 | 2 | — | 0110-giac-2.js |
| removeEquation | 7066 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7077 | 6 | — | 0110-giac-2.js |
| eqSide | 7084 | 5 | — | 0110-giac-2.js |
| solveExpr | 7089 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7103 | 4 | — | 0110-giac-2.js |
| closeForm | 7107 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7119 | 4 | — | 0110-giac-2.js |
| focusBox | 7126 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7135 | 11 | — | 0110-giac-2.js |
| formEnter | 7149 | 17 | — | 0110-giac-2.js |
| formChanged | 7166 | 68 | — | 0110-giac-2.js |
| revealResult | 7238 | 14 | — | 0110-giac-2.js |
| formInsert | 7253 | 17 | — | 0110-giac-2.js |
| formCalculate | 7270 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7303 | 8 | — | 0110-giac-2.js |
| formRestore | 7311 | 8 | — | 0110-giac-2.js |
| formRemember | 7320 | 19 | — | 0110-giac-2.js |
| keepDraft | 7342 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7347 | 5 | — | 0110-giac-2.js |
| formStep | 7353 | 14 | — | 0110-giac-2.js |
| formClear | 7367 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7378 | 23 | — | 0110-giac-2.js |
| matrixCells | 7402 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7412 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7425 | 8 | — | 0110-giac-2.js |
| tableIn | 7442 | 18 | — | 0110-giac-2.js |
| splitRow | 7460 | 1 | — | 0110-giac-2.js |
| pasteValue | 7476 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7484 | 10 | — | 0110-giac-2.js |
| pastedValues | 7495 | 7 | — | 0110-giac-2.js |
| pastedCells | 7503 | 8 | — | 0110-giac-2.js |
| pasteText | 7513 | 6 | — | 0110-giac-2.js |
| clipApi | 7522 | 1 | — | 0110-giac-2.js |
| clipShow | 7525 | 4 | — | 0110-giac-2.js |
| clipLook | 7529 | 8 | — | 0110-giac-2.js |
| clipPaste | 7537 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7550 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7619 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7628 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7657 | 27 | — | 0110-giac-2.js |
| parseBlock | 7685 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7699 | 21 | — | 0110-giac-2.js |
| formPaste | 7720 | 28 | — | 0110-giac-2.js |
| splitTop | 7750 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7761 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7804 | 9 | — | 0110-giac-2.js |
| hasX | 7819 | 1 | — | 0110-giac-2.js |
| r6 | 7820 | 1 | — | 0110-giac-2.js |
| eqVars | 7821 | 4 | — | 0110-giac-2.js |
| formGraphable | 7825 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7845 | 12 | — | 0110-giac-2.js |
| around | 7857 | 1 | — | 0110-giac-2.js |
| pairText | 7859 | 1 | — | 0110-giac-2.js |
| formGraph | 7860 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7944 | 11 | — | 0120-giac-3.js |
| plotSystem | 7956 | 15 | — | 0120-giac-3.js |
| matrixRows | 7982 | 15 | — | 0120-giac-3.js |
| graphRoute | 7997 | 39 | — | 0120-giac-3.js |
| graphOf | 8036 | 23 | — | 0120-giac-3.js |
| graphLabel | 8060 | 2 | — | 0120-giac-3.js |
| plottable | 8067 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8076 | 1 | — | 0120-giac-3.js |
| beforeClose | 8078 | 4 | — | 0120-giac-3.js |
| selectBox | 8084 | 17 | — | 0120-giac-3.js |
| firstPart | 8103 | 1 | — | 0120-giac-3.js |
| referenceParts | 8117 | 1 | — | 0120-giac-3.js |
| referenceText | 8118 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8119 | 1 | — | 0120-giac-3.js |
| lineRefs | 8121 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8122 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8149 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8171 | 1 | — | 0120-giac-3.js |
| asValue | 8174 | 1 | — | 0120-giac-3.js |
| refsPut | 8176 | 23 | — | 0120-giac-3.js |
| putAns | 8205 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8216 | 1 | — | 0120-giac-3.js |
| isOwnName | 8227 | 1 | — | 0120-giac-3.js |
| ansApart | 8228 | 1 | — | 0120-giac-3.js |
| ansFixed | 8229 | 12 | — | 0120-giac-3.js |
| ansNot | 8241 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8255 | 1 | — | 0120-giac-3.js |
| hasConstant | 8288 | 4 | — | 0120-giac-3.js |
| rowValue | 8293 | 9 | — | 0120-giac-3.js |
| insertText | 8306 | 1 | — | 0120-giac-3.js |
| wrapValue | 8307 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8310 | 7 | — | 0120-giac-3.js |
| roundHowText | 8318 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8324 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8330 | 1 | — | 0120-giac-3.js |
| sureZeros | 8335 | 5 | — | 0120-giac-3.js |
| farFrom | 8341 | 8 | — | 0120-giac-3.js |
| halfUlp | 8350 | 1 | — | 0120-giac-3.js |
| keptValue | 8358 | 11 | — | 0120-giac-3.js |
| applyUnc | 8371 | 1 | — | 0120-giac-3.js |
| settlePM | 8376 | 1 | — | 0120-giac-3.js |
| settleUnc | 8381 | 24 | — | 0120-giac-3.js |
| pmRight | 8422 | 1 | — | 0120-giac-3.js |
| lossKind | 8423 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8438 | 1 | — | 0120-giac-3.js |
| lossFound | 8442 | 18 | — | 0120-giac-3.js |
| settleLoss | 8462 | 35 | — | 0120-giac-3.js |
| lossPreview | 8499 | 6 | — | 0120-giac-3.js |
| decParts | 8507 | 1 | — | 0120-giac-3.js |
| sigDigits | 8509 | 1 | — | 0120-giac-3.js |
| roundSig | 8511 | 1 | — | 0120-giac-3.js |
| decAgree | 8513 | 1 | — | 0120-giac-3.js |
| curPrecision | 8515 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8519 | 1 | — | 0120-giac-3.js |
| ansBack | 8535 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8553 | 1 | — | 0120-giac-3.js |
| bigGet | 8559 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8562 | 1 | — | 0120-giac-3.js |
| bigTried | 8563 | 1 | — | 0120-giac-3.js |
| hpGet | 8564 | 1 | — | 0120-giac-3.js |
| selUnc | 8568 | 5 | — | 0120-giac-3.js |
| lineUsable | 8574 | 1 | — | 0120-giac-3.js |
| refApprox | 8576 | 7 | — | 0120-giac-3.js |
| refineRefs | 8587 | 36 | — | 0120-giac-3.js |
| askExact | 8633 | 8 | — | 0120-giac-3.js |
| askValue | 8641 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8657 | 23 | — | 0120-giac-3.js |
| knowSure | 8682 | 26 | — | 0120-giac-3.js |
| sureRefs | 8709 | 6 | — | 0120-giac-3.js |
| lineAgain | 8720 | 1 | — | 0120-giac-3.js |
| ungrouped | 8721 | 1 | — | 0120-giac-3.js |
| bigExact | 8722 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8763 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8775 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8781 | 4 | — | 0120-giac-3.js |
| insertResult | 8786 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8825 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8834 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8836 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8842 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8843 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8851 | 1 | — | 0120-giac-3.js |
| renderHistory | 8859 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8898 | 4 | — | 0120-giac-3.js |
| drawOlder | 8902 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8917 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8921 | 12 | — | 0120-giac-3.js |
| historyItem | 8934 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8997 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9023 | 16 | — | 0120-giac-3.js |
| oneItems | 9046 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9047 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9048 | 11 | — | 0120-giac-3.js |
| oneLines | 9059 | 14 | — | 0120-giac-3.js |
| edgeFade | 9075 | 6 | — | 0120-giac-3.js |
| fadeSel | 9085 | 1 | — | 0120-giac-3.js |
| fadesIn | 9086 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9099 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9111 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9142 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9194 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9195 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9203 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9238 | 1 | — | 0120-giac-3.js |
| historyMenu | 9239 | 93 | — | 0120-giac-3.js |
| functionOfX | 9335 | 8 | — | 0120-giac-3.js |
| outerParens | 9344 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9363 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9422 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9432 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9442 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9455 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9460 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9472 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9474 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9487 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9490 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9510 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9516 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9517 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9524 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9554 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9555 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9559 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9577 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9695 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9743 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9934 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9996 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10031 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10052 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11166 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11180 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11183 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11189 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11190 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11207 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11211 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11212 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11224 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11234 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11296 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11336 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11469 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11511 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11518 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11519 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11531 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11532 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11533 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11534 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11540 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11566 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11580 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11587 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11603 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11672 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11714 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11723 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11732 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11741 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11751 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11767 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11775 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11781 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11797 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11802 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11814 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11815 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11817 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11820 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11826 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11839 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11840 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11842 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11849 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11870 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11881 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11886 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11907 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11917 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11927 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11934 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11942 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11943 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11992 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11996 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12006 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12055 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12073 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12074 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12075 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12076 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12079 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12084 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12091 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12094 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12107 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12109 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12120 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12128 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12156 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12158 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12172 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12188 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12222 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12236 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12243 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12244 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12256 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12261 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12423 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12433 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12451 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12460 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12481 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12487 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12508 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12514 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12524 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12539 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12571 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12576 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12615 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12645 | 4 | — | 0150-a-line-of-the.js |
| layers | 12649 | 17 | — | 0150-a-line-of-the.js |
| panel | 12668 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12713 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12788 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12796 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12813 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12864 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12894 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12921 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12926 | 14 | — | 0160-examples.js |
| runStarter | 12940 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12950 | 1 | — | 0160-examples.js |
| useExample | 13092 | 4 | — | 0160-examples.js |
| openExamples | 13096 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13132 | 8 | — | 0170-catalogs.js |
| readCatalog | 13147 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13213 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13221 | 7 | — | 0170-catalogs.js |
| catName | 13269 | 1 | — | 0170-catalogs.js |
| openCatalog | 13439 | 68 | — | 0170-catalogs.js |
| localName | 13512 | 8 | — | 0170-catalogs.js |
| catalogRow | 13520 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13560 | 6 | — | 0170-catalogs.js |
| argSep | 13568 | 1 | — | 0170-catalogs.js |
| syntaxText | 13569 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13580 | 4 | — | 0170-catalogs.js |
| useItem | 13584 | 5 | — | 0170-catalogs.js |
| unitText | 13627 | 5 | — | 0170-catalogs.js |
| loadSugData | 13632 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13639 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13667 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13683 | 15 | — | 0170-catalogs.js |
| unitsIn | 13700 | 14 | — | 0170-catalogs.js |
| unitNote | 13714 | 1 | — | 0170-catalogs.js |
| conversionChips | 13752 | 13 | — | 0170-catalogs.js |
| nameChips | 13767 | 40 | — | 0170-catalogs.js |
| unitCategory | 13808 | 4 | — | 0170-catalogs.js |
| showSuggest | 13812 | 11 | — | 0170-catalogs.js |
| applySuggest | 13824 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13851 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13893 | 62 | — | 0170-catalogs.js |
| argContext | 13961 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13979 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14016 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14048 | 1 | — | 0180-plot.js |
| topParts | 14050 | 12 | — | 0180-plot.js |
| topEquals | 14063 | 9 | — | 0180-plot.js |
| polarText | 14073 | 1 | — | 0180-plot.js |
| lineItems | 14075 | 28 | — | 0180-plot.js |
| equal2dKey | 14107 | 1 | — | 0180-plot.js |
| equal2dFor | 14108 | 9 | — | 0180-plot.js |
| plotItems | 14117 | 7 | — | 0180-plot.js |
| itemDefines | 14127 | 1 | — | 0180-plot.js |
| boxKind | 14142 | 1 | — | 0180-plot.js |
| tRange | 14144 | 1 | — | 0180-plot.js |
| sampleCurve | 14146 | 28 | — | 0180-plot.js |
| marchCells | 14176 | 48 | — | 0180-plot.js |
| gridAxis | 14224 | 1 | — | 0180-plot.js |
| computeImplicit | 14226 | 50 | — | 0180-plot.js |
| implicitWindow | 14277 | 8 | — | 0180-plot.js |
| shownExpr | 14288 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14300 | 1 | — | 0190-sliders.js |
| fkLetters | 14303 | 4 | — | 0190-sliders.js |
| sliderLetters | 14307 | 10 | — | 0190-sliders.js |
| withSliders | 14318 | 4 | — | 0190-sliders.js |
| sliderOf | 14325 | 9 | — | 0190-sliders.js |
| sliderSet | 14334 | 5 | — | 0190-sliders.js |
| sliderValues | 14339 | 5 | — | 0190-sliders.js |
| sliderShown | 14344 | 1 | — | 0190-sliders.js |
| sliderBox | 14347 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14475 | 22 | — | 0190-sliders.js |
| sliderGif | 14499 | 39 | — | 0190-sliders.js |
| frameWithBand | 14539 | 12 | — | 0190-sliders.js |
| closedCurve | 14553 | 6 | — | 0190-sliders.js |
| selfCrossings | 14565 | 35 | — | 0190-sliders.js |
| crossesItself | 14600 | 40 | — | 0190-sliders.js |
| polarCover | 14649 | 42 | — | 0190-sliders.js |
| overlapShare | 14691 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14731 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14762 | 1 | — | 0190-sliders.js |
| curveValue | 14763 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14784 | 23 | — | 0190-sliders.js |
| computeCurves | 14807 | 12 | — | 0190-sliders.js |
| curvesBox | 14820 | 8 | — | 0190-sliders.js |
| drawCurves | 14828 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14848 | 10 | — | 0190-sliders.js |
| openPlot | 14858 | 213 | — | 0190-sliders.js |
| openPlotWith | 15079 | 30 | — | 0190-sliders.js |
| askEngine | 15114 | 4 | — | 0190-sliders.js |
| askNumber | 15123 | 4 | — | 0190-sliders.js |
| askText | 15129 | 1 | — | 0190-sliders.js |
| withoutC | 15133 | 8 | — | 0190-sliders.js |
| applyPending | 15142 | 45 | — | 0190-sliders.js |
| compute | 15187 | 98 | — | 0190-sliders.js |
| autoView | 15285 | 50 | — | 0190-sliders.js |
| ctlRoom | 15336 | 4 | — | 0190-sliders.js |
| withoutRoom | 15341 | 5 | — | 0190-sliders.js |
| gifRoom | 15347 | 5 | — | 0190-sliders.js |
| niceStep | 15352 | 6 | — | 0190-sliders.js |
| fmt | 15359 | 7 | — | 0190-sliders.js |
| gridValues | 15368 | 8 | — | 0190-sliders.js |
| viewOk | 15377 | 4 | — | 0190-sliders.js |
| draw | 15381 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15492 | 27 | — | 0190-sliders.js |
| shortValue | 15521 | 10 | — | 0190-sliders.js |
| zoom | 15531 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15562 | 134 | — | 0190-sliders.js |
| showPoint | 15696 | 22 | — | 0190-sliders.js |
| setItems | 15719 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15751 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15799 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15800 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15805 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15821 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15825 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15826 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15841 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15870 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15884 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15909 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15971 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15976 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15977 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15979 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15983 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15995 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16009 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16015 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16024 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16050 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16068 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16092 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16104 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16113 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16116 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16118 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16126 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16146 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16169 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16177 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16179 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16193 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16219 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16221 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16227 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16242 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16250 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16252 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16272 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16295 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16301 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16308 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16330 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16361 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16367 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16377 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16409 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16429 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16431 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16441 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16459 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16467 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16474 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16491 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16503 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16516 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16518 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16523 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16529 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16530 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16532 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16533 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16540 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16550 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16558 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16610 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16631 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16636 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16644 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16659 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16691 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16760 | 65 | — | 0230-area.js |
| syncAreaBox | 16826 | 8 | — | 0230-area.js |
| setAreaOpen | 16836 | 11 | — | 0230-area.js |
| revToggled | 16849 | 11 | — | 0230-area.js |
| revFailed | 16868 | 6 | — | 0230-area.js |
| revLit | 16874 | 1 | — | 0230-area.js |
| revTo3d | 16875 | 25 | — | 0230-area.js |
| revHint | 16902 | 13 | — | 0230-area.js |
| revReady | 16917 | 7 | — | 0230-area.js |
| buildShapes | 16928 | 27 | — | 0230-area.js |
| buildShapes2d | 16955 | 1 | — | 0230-area.js |
| drawShape2d | 16958 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16970 | 23 | — | 0230-area.js |
| areaG | 16993 | 1 | — | 0230-area.js |
| areaTyped | 16997 | 1 | — | 0230-area.js |
| areaPairChanged | 16998 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17070 | 16 | — | 0230-area.js |
| findCrossings | 17090 | 44 | — | 0230-area.js |
| crossingsOver | 17137 | 12 | — | 0230-area.js |
| short | 17150 | 1 | — | 0230-area.js |
| splitRoots | 17152 | 8 | — | 0230-area.js |
| computeArea | 17163 | 12 | — | 0230-area.js |
| areaNotDrawn | 17176 | 10 | — | 0230-area.js |
| areaKey | 17187 | 4 | — | 0230-area.js |
| showAreaMode | 17191 | 7 | — | 0230-area.js |
| setAreaMode | 17198 | 11 | — | 0230-area.js |
| revealArea | 17210 | 9 | — | 0230-area.js |
| computeAreaOnly | 17220 | 95 | — | 0230-area.js |
| seriesY | 17317 | 11 | — | 0230-area.js |
| drawArea | 17328 | 88 | — | 0230-area.js |
| fmtK | 17417 | 5 | — | 0230-area.js |
| revState | 17423 | 4 | — | 0230-area.js |
| revUndoable | 17427 | 12 | — | 0230-area.js |
| revRestore | 17439 | 7 | — | 0230-area.js |
| revOpen | 17447 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17466 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17467 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17469 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17474 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17486 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17489 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17502 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17517 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17566 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17573 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17580 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17591 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17614 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17635 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17649 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17659 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17663 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17718 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17720 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17866 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17893 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17984 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18130 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18162 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18175 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18191 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18192 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18194 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18206 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18219 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18226 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18230 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18241 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18447 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18464 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18630 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18648 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18651 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18675 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18695 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18702 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18727 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18740 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18806 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18919 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18954 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18967 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18997 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19019 | 1 | — | 0260-volume.js |
| shapeTo3d | 19021 | 7 | — | 0260-volume.js |
| buildVolume3d | 19028 | 146 | — | 0260-volume.js |
| volumeAuto | 19176 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19188 | 7 | — | 0260-volume.js |
| drawSphere | 19197 | 26 | — | 0260-volume.js |
| clearVolume | 19224 | 8 | — | 0260-volume.js |
| setVolumeShade | 19234 | 15 | — | 0260-volume.js |
| solidNow | 19257 | 7 | — | 0260-volume.js |
| showSolidValues | 19264 | 17 | — | 0260-volume.js |
| solidRefresh | 19282 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19287 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19294 | 30 | — | 0260-volume.js |
| volumeSetup | 19325 | 10 | — | 0260-volume.js |
| realRegion | 19345 | 10 | — | 0260-volume.js |
| findRealRegion | 19355 | 58 | — | 0260-volume.js |
| signChanges | 19414 | 9 | — | 0260-volume.js |
| polar | 19423 | 1 | — | 0260-volume.js |
| regionExpr | 19426 | 6 | — | 0260-volume.js |
| regionNumeric | 19434 | 10 | — | 0260-volume.js |
| regionDigits | 19445 | 1 | — | 0260-volume.js |
| regionExact | 19451 | 1 | — | 0260-volume.js |
| regionIntegral | 19454 | 8 | — | 0260-volume.js |
| aboutValue | 19463 | 1 | — | 0260-volume.js |
| computeVolume | 19466 | 32 | — | 0260-volume.js |
| encOffer | 19501 | 9 | — | 0260-volume.js |
| computeSurface | 19512 | 71 | — | 0260-volume.js |
| encD | 19606 | 1 | — | 0260-volume.js |
| encGrid | 19608 | 5 | — | 0260-volume.js |
| encParts | 19614 | 22 | — | 0260-volume.js |
| encEdge | 19638 | 14 | — | 0260-volume.js |
| nearSimples | 19653 | 12 | — | 0260-volume.js |
| nearSimple | 19665 | 1 | — | 0260-volume.js |
| shiftSq | 19667 | 1 | — | 0260-volume.js |
| encValues | 19669 | 1 | — | 0260-volume.js |
| encRound | 19671 | 39 | — | 0260-volume.js |
| encRect | 19712 | 33 | — | 0260-volume.js |
| encSum | 19747 | 28 | — | 0260-volume.js |
| encNumeric | 19777 | 6 | — | 0260-volume.js |
| encText | 19784 | 12 | — | 0260-volume.js |
| encExpr | 19798 | 13 | — | 0260-volume.js |
| encIntegral | 19813 | 20 | — | 0260-volume.js |
| encRegion | 19836 | 34 | — | 0260-volume.js |
| computeEnclosed | 19871 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19961 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19962 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19975 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19987 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20008 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20010 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20110 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20183 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20200 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20200 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20202 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20210 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20225 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20233 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20239 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20274 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20284 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20296 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20380 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20386 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20395 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20474 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20476 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20485 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20510 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20541 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20607 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20627 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20640 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20651 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20652 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20658 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20716 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20717 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20717 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20718 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20719 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20720 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20721 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20758 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20772 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20773 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20779 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20803 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20812 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20847 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20854 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20857 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20864 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20882 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20889 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20917 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20923 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20924 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21114 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21127 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21177 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21185 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21201 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21235 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21253 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21254 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21261 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21267 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21279 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21284 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21299 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21318 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21339 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21389 | 10 | — | 0290-3d-plot-1.js |
| labText | 21400 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21403 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21404 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21415 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21430 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21435 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21454 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21469 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21498 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21500 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21502 | 1 | — | 0290-3d-plot-1.js |
| digits | 21504 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21514 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21518 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21525 | 29 | — | 0290-3d-plot-1.js |
| digText | 21555 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21564 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21566 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21568 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21572 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21584 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21664 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21673 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21689 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21696 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21869 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21896 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21925 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21946 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21958 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21971 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21984 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22042 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22045 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22074 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22152 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22183 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22224 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22269 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22276 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22282 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22291 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22296 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22302 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22303 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22304 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22308 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22309 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22310 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22318 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22370 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22394 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22451 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22481 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22514 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22538 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22545 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22604 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22611 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22822 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22841 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22884 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22887 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22888 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22890 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22894 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22900 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23015 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23064 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23084 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23219 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23232 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23289 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23410 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23575 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23618 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23819 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23840 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23842 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23853 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23872 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23903 | 1 | — | 0310-3d-plot-3.js |
| pp | 23905 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23908 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23915 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23925 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23932 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23970 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24010 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24018 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24025 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24055 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24057 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24064 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24081 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24095 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24170 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24285 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24355 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24384 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24437 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24462 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24521 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24533 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24785 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24789 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25576 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25589 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25610 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25641 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25861 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25862 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25864 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25873 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25874 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25876 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25879 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25880 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25886 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25897 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25898 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25911 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25944 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25958 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25978 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26001 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26025 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26045 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26062 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26067 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26073 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26087 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26088 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26105 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26131 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26145 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26169 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26182 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26209 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26752 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26758 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26762 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26763 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26764 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26770 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26789 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26847 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26851 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26857 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26865 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26878 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27083 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27140 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27143 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27146 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27147 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27148 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27174 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27181 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27193 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27202 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27222 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27245 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27251 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27255 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27274 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27312 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27356 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27390 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27392 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27393 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27399 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27401 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27413 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27426 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27438 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27449 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27468 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27481 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27503 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27510 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27522 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27527 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27572 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27600 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27615 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27663 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27911 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27936 | 14 | — | 0380-user-definitions.js |
| noteNames | 27951 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27970 | 8 | — | 0380-user-definitions.js |
| noArgument | 27979 | 1 | — | 0380-user-definitions.js |
| savedForm | 27981 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27986 | 30 | — | 0380-user-definitions.js |
| renameDef | 28020 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28031 | 5 | — | 0380-user-definitions.js |
| defsNow | 28069 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28075 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28091 | 1 | — | 0380-user-definitions.js |
| openDefs | 28092 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28247 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28255 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28274 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28302 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28312 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28313 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28322 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28333 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28343 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28387 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28408 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28420 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28433 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28446 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28447 | 28 | — | 0400-history-search-selection.js |
| selKey | 28480 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28481 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28505 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28530 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28538 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28567 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28574 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28588 | 15 | — | 0400-history-search-selection.js |
| selMore | 28603 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28676 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28681 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28693 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28694 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28710 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28719 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28749 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28763 | 7 | — | 0410-memory-keys.js |
| showMemory | 28770 | 11 | — | 0410-memory-keys.js |
| memOp | 28787 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28806 | 1 | — | 0410-memory-keys.js |
| memRecall | 28815 | 3 | — | 0410-memory-keys.js |
| memAdd | 28820 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28890 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28904 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28921 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28926 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28943 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28953 | 5 | — | 0420-what-is-new.js |
| CARDS | 28960 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28968 | 5 | — | 0420-what-is-new.js |
| closeNews | 28975 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28976 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29020 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29043 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29044 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29047 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29058 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29060 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29088 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29094 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29102 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29107 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29116 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29166 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29168 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29184 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29194 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29204 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29212 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29214 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29235 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29257 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29275 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29284 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29301 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29304 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29310 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29319 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29329 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29340 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29365 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29369 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29376 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29397 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29398 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29412 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29418 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29424 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29439 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29543 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29550 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29578 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29584 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29593 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29600 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29607 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29613 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29618 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29623 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29624 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29625 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29634 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29639 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29650 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29657 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29681 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29684 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29701 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29732 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29742 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29747 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29750 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29753 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29757 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29768 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29787 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30009 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30026 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30028 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30036 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30040 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30047 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30056 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30063 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30070 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30093 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30094 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30098 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30110 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30124 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30186 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30219 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30306 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30319 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30356 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30358 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30360 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30363 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30370 | 1 | — | 0440-everyday-calculations.js |
| grown | 30373 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30375 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30454 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30456 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30495 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30502 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30504 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30505 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30507 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30507 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30509 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30511 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30514 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30518 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30518 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30520 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30521 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30522 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30524 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30526 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30539 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30543 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30544 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30548 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30607 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30617 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30627 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30725 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30799 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30848 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30925 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30969 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30979 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31039 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31046 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31048 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31068 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31069 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31070 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31072 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31075 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31076 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31122 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31137 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31141 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31147 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31153 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31200 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31216 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31218 | 5 | — | 0460-statistics-1.js |
| statNum | 31224 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31239 | 5 | — | 0460-statistics-1.js |
| statVal | 31248 | 4 | — | 0460-statistics-1.js |
| statPlain | 31260 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31271 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31283 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31295 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31308 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31315 | 4 | — | 0460-statistics-1.js |
| statMedian | 31325 | 1 | — | 0460-statistics-1.js |
| statSum | 31329 | 5 | — | 0460-statistics-1.js |
| statOne | 31335 | 17 | — | 0460-statistics-1.js |
| allSame | 31355 | 1 | — | 0460-statistics-1.js |
| statLine | 31358 | 17 | — | 0460-statistics-1.js |
| statR2 | 31377 | 10 | — | 0460-statistics-1.js |
| statModels | 31388 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31505 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31519 | 1 | — | 0460-statistics-1.js |
| notePut | 31520 | 1 | — | 0460-statistics-1.js |
| noteSum | 31521 | 1 | — | 0460-statistics-1.js |
| cellPut | 31524 | 1 | — | 0460-statistics-1.js |
| cellSum | 31525 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31526 | 21 | — | 0460-statistics-1.js |
| slipKey | 31575 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31577 | 155 | — | 0460-statistics-1.js |
| importDecode | 31749 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31767 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31788 | 7 | — | 0460-statistics-1.js |
| importParse | 31796 | 33 | — | 0460-statistics-1.js |
| importFailText | 31829 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31843 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31858 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31934 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31958 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31964 | 2 | — | 0460-statistics-1.js |
| noteWord | 31968 | 1 | — | 0460-statistics-1.js |
| noteUses | 31970 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31984 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32674 | 9 | — | 0470-statistics-2.js |
| DISTS | 32684 | 7 | — | 0470-statistics-2.js |
| distCheck | 32693 | 7 | — | 0470-statistics-2.js |
| distPdf | 32701 | 14 | — | 0470-statistics-2.js |
| distMoments | 32736 | 7 | — | 0470-statistics-2.js |
| distRange | 32743 | 8 | — | 0470-statistics-2.js |
| distExpr | 32757 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32772 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32792 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32835 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32863 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32879 | 8 | — | 0470-statistics-2.js |
| tickNum | 32887 | 1 | — | 0470-statistics-2.js |
| binStep | 32891 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32902 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32904 | 1 | — | 0470-statistics-2.js |
| statsNow | 32910 | 1 | — | 0470-statistics-2.js |
| statsWith | 32917 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32929 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32952 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32966 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33720 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33726 | 5 | — | 0470-statistics-2.js |
| unitKind | 33744 | 1 | — | 0470-statistics-2.js |
| convUnits | 33747 | 1 | — | 0470-statistics-2.js |
| unitShort | 33749 | 1 | — | 0470-statistics-2.js |
| unitName | 33751 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33753 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33754 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33756 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33758 | 4 | — | 0470-statistics-2.js |
| plainText | 33768 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33770 | 6 | — | 0470-statistics-2.js |
| currencySign | 33777 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33784 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33786 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33789 | 1 | — | 0470-statistics-2.js |
| unitParts | 33791 | 13 | — | 0470-statistics-2.js |
| unitWords | 33805 | 1 | — | 0470-statistics-2.js |
| unitFind | 33807 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33829 | 33 | — | 0470-statistics-2.js |
| openConverter | 33864 | 5 | — | 0470-statistics-2.js |
| convertPane | 33876 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33883 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34347 | 1 | — | 0480-tools-1.js |
| toolMatches | 34348 | 6 | — | 0480-tools-1.js |
| toolTexts | 34359 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34372 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34381 | 4 | — | 0480-tools-1.js |
| toolMoment | 34390 | 1 | — | 0480-tools-1.js |
| toolCopy | 34391 | 1 | — | 0480-tools-1.js |
| toolKeep | 34392 | 1 | — | 0480-tools-1.js |
| toolMemo | 34394 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34395 | 1 | — | 0480-tools-1.js |
| itApi | 34396 | 8 | — | 0480-tools-1.js |
| loadCAD | 34405 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34411 | 4 | — | 0480-tools-1.js |
| cadApi | 34415 | 12 | — | 0480-tools-1.js |
| openCAD | 34427 | 4 | — | 0480-tools-1.js |
| pickCad | 34433 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34458 | 8 | — | 0480-tools-1.js |
| cadArrived | 34466 | 26 | — | 0480-tools-1.js |
| loadAR | 34493 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34496 | 4 | — | 0480-tools-1.js |
| arApi | 34502 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34509 | 3 | — | 0480-tools-1.js |
| loadTech | 34515 | 4 | — | 0480-tools-1.js |
| jsonOf | 34519 | 1 | — | 0480-tools-1.js |
| techApi | 34520 | 23 | — | 0480-tools-1.js |
| openTech | 34543 | 3 | — | 0480-tools-1.js |
| openToolLine | 34547 | 1 | — | 0480-tools-1.js |
| itKindOf | 34552 | 17 | — | 0480-tools-1.js |
| itWork | 34569 | 4 | — | 0480-tools-1.js |
| itPreview | 34574 | 8 | — | 0480-tools-1.js |
| itCommit | 34583 | 13 | — | 0480-tools-1.js |
| updateItBand | 34599 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34615 | 3 | — | 0480-tools-1.js |
| useTool | 34618 | 11 | — | 0480-tools-1.js |
| toolRow | 34629 | 5 | — | 0480-tools-1.js |
| openTools | 34634 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34700 | 2 | — | 0480-tools-1.js |
| PV | 34703 | 23 | — | 0480-tools-1.js |
| PHYS | 34728 | 146 | — | 0480-tools-1.js |
| typedSig | 34876 | 8 | — | 0480-tools-1.js |
| sigRound | 34888 | 17 | — | 0480-tools-1.js |
| unitShow | 34906 | 1 | — | 0480-tools-1.js |
| supNum | 34907 | 1 | — | 0480-tools-1.js |
| unitDim | 34910 | 8 | — | 0480-tools-1.js |
| closedExpr | 34921 | 1 | — | 0480-tools-1.js |
| physValue | 34922 | 16 | — | 0480-tools-1.js |
| physParse | 34939 | 6 | — | 0480-tools-1.js |
| physAsk | 34958 | 1 | — | 0480-tools-1.js |
| physGate | 34960 | 21 | — | 0480-tools-1.js |
| physSolve | 34981 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35033 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35230 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35231 | 1 | — | 0480-tools-1.js |
| prRng | 35234 | 5 | — | 0480-tools-1.js |
| prGcd | 35239 | 1 | — | 0480-tools-1.js |
| prQ | 35240 | 1 | — | 0480-tools-1.js |
| prQtext | 35241 | 1 | — | 0480-tools-1.js |
| prPoly | 35244 | 9 | — | 0480-tools-1.js |
| prMake | 35254 | 75 | — | 0480-tools-1.js |
| prSteps | 35330 | 1 | — | 0480-tools-1.js |
| prAsk | 35331 | 6 | — | 0480-tools-1.js |
| prAnswer | 35338 | 8 | — | 0480-tools-1.js |
| prParts | 35347 | 7 | — | 0480-tools-1.js |
| prJudge | 35355 | 23 | — | 0480-tools-1.js |
| prHint | 35379 | 11 | — | 0480-tools-1.js |
| prRedo | 35390 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35391 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35392 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35396 | 2 | — | 0480-tools-1.js |
| prIsIT | 35398 | 1 | — | 0480-tools-1.js |
| prSub | 35399 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35400 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35401 | 76 | — | 0480-tools-1.js |
| prAskIT | 35477 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35503 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35515 | 18 | — | 0480-tools-1.js |
| prHintIT | 35534 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35562 | 32 | — | 0480-tools-1.js |
| itGoName | 35710 | 6 | — | 0490-tools-2.js |
| itGo | 35716 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35721 | 23 | — | 0490-tools-2.js |
| openITIndex | 35744 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35758 | 13 | — | 0490-tools-2.js |
| prPrint | 35771 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35781 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35891 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35975 | 1 | — | 0490-tools-2.js |
| cardOf | 35984 | 1 | — | 0490-tools-2.js |
| levelName | 35985 | 1 | — | 0490-tools-2.js |
| openLearn | 35986 | 30 | — | 0490-tools-2.js |
| cardGraph | 36017 | 37 | — | 0490-tools-2.js |
| cardExample | 36058 | 18 | — | 0490-tools-2.js |
| cardSection | 36076 | 1 | — | 0490-tools-2.js |
| symLearned | 36093 | 1 | — | 0490-tools-2.js |
| symDictInto | 36094 | 25 | — | 0490-tools-2.js |
| symExample | 36123 | 7 | — | 0490-tools-2.js |
| symSlider | 36131 | 28 | — | 0490-tools-2.js |
| openSymCard | 36160 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36187 | 33 | — | 0490-tools-2.js |
| openCard | 36221 | 34 | — | 0490-tools-2.js |
| autoArgs | 36256 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36257 | 27 | — | 0490-tools-2.js |
| keyWhere | 36288 | 8 | — | 0490-tools-2.js |
| howShown | 36296 | 1 | — | 0490-tools-2.js |
| howGo | 36297 | 1 | — | 0490-tools-2.js |
| howRow | 36298 | 9 | — | 0490-tools-2.js |
| cardForLine | 36308 | 24 | — | 0490-tools-2.js |
| cardKeys | 36333 | 1 | — | 0490-tools-2.js |
| cardHow | 36338 | 7 | — | 0490-tools-2.js |
| lsE | 36346 | 1 | — | 0490-tools-2.js |
| lsS | 36347 | 1 | — | 0490-tools-2.js |
| ownText | 36349 | 1 | — | 0490-tools-2.js |
| lessonFill | 36360 | 10 | — | 0490-tools-2.js |
| prHow | 36372 | 1 | — | 0490-tools-2.js |
| unitSheet | 36375 | 10 | — | 0490-tools-2.js |
| newestLine | 36388 | 1 | — | 0490-tools-2.js |
| openToolId | 36389 | 1 | — | 0490-tools-2.js |
| open3dTry | 36390 | 7 | — | 0490-tools-2.js |
| needLine | 36397 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36398 | 36 | — | 0490-tools-2.js |
| openAppCard | 36434 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36453 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36458 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36466 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36478 | 8 | — | 0500-lists.js |
| openLists | 36486 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36510 | 2 | — | 0510-result-actions.js |
| copyActs | 36512 | 1 | — | 0510-result-actions.js |
| valueSheet | 36513 | 6 | — | 0510-result-actions.js |
| resultSheet | 36527 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36540 | 7 | — | 0510-result-actions.js |
| keepResult | 36555 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36565 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36741 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36949 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36991 | 1 | — | 0520-settings.js |
| updateChips | 36992 | 12 | — | 0520-settings.js |
| fitBar | 37012 | 6 | — | 0520-settings.js |
| fitEntry | 37037 | 27 | — | 0520-settings.js |
| fieldInSight | 37066 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37076 | 10 | — | 0520-settings.js |
| precisionOther | 37087 | 6 | — | 0520-settings.js |
| cycle | 37093 | 7 | — | 0520-settings.js |
| quickNow | 37104 | 1 | — | 0520-settings.js |
| quickSheet | 37105 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37127 | 6 | — | 0520-settings.js |
| saveSettings | 37138 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37156 | 5 | — | 0530-about.js |
| shareApp | 37162 | 6 | — | 0530-about.js |
| sendFeedback | 37170 | 9 | — | 0530-about.js |
| openAbout | 37179 | 53 | — | 0530-about.js |
| loadLicenses | 37233 | 10 | — | 0530-about.js |
| openLicenses | 37243 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37272 | 1 | — | 0540-pro.js |
| proPrompt | 37278 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37315 | 5 | — | 0540-pro.js |
| openTerms | 37323 | 1 | — | 0540-pro.js |
| cautionLine | 37329 | 4 | — | 0540-pro.js |
| joinSentences | 37334 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37339 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37351 | 1 | — | 0540-pro.js |
| PRO_LINE | 37353 | 24 | — | 0540-pro.js |
| PRO_INFO | 37378 | 32 | — | 0540-pro.js |
| proFeatures | 37414 | 7 | — | 0540-pro.js |
| proIco | 37444 | 6 | — | 0540-pro.js |
| freeFeatures | 37451 | 6 | — | 0540-pro.js |
| openPro | 37457 | 7 | — | 0540-pro.js |
| proStrip | 37468 | 18 | — | 0540-pro.js |
| fillPro | 37486 | 78 | — | 0540-pro.js |
| buyPro | 37564 | 4 | — | 0540-pro.js |
| restorePro | 37568 | 5 | — | 0540-pro.js |
| proChanged | 37574 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37590 | 30 | — | 0550-export.js |
| plainNumber | 37625 | 4 | — | 0550-export.js |
| clearHistImport | 37637 | 4 | histImport | 0550-export.js |
| importHistory | 37641 | 6 | histImport | 0550-export.js |
| csvContext | 37662 | 6 | — | 0550-export.js |
| readContext | 37668 | 13 | — | 0550-export.js |
| mapSnapshot | 37681 | 1 | — | 0550-export.js |
| fitFormOk | 37686 | 1 | — | 0550-export.js |
| histArith | 37687 | 1 | — | 0550-export.js |
| histValueOk | 37688 | 1 | — | 0550-export.js |
| saysExact | 37691 | 1 | — | 0550-export.js |
| keptValueOk | 37692 | 1 | — | 0550-export.js |
| histDec | 37700 | 1 | — | 0550-export.js |
| histKindCell | 37708 | 1 | — | 0550-export.js |
| histValueCell | 37716 | 1 | — | 0550-export.js |
| histSolFits | 37719 | 9 | — | 0550-export.js |
| histValueFits | 37731 | 21 | — | 0550-export.js |
| histToolFromFile | 37756 | 15 | — | 0550-export.js |
| exprForm | 37775 | 1 | — | 0550-export.js |
| histKeyExpr | 37776 | 1 | — | 0550-export.js |
| histFromComma | 37778 | 7 | — | 0550-export.js |
| histFromFile | 37789 | 6 | — | 0550-export.js |
| histExprFromFile | 37798 | 4 | — | 0550-export.js |
| histMinute | 37804 | 1 | — | 0550-export.js |
| histFileSame | 37817 | 23 | — | 0550-export.js |
| histAnswerKey | 37843 | 6 | — | 0550-export.js |
| histSameLine | 37852 | 2 | — | 0550-export.js |
| renumberRead | 37858 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37873 | 6 | — | 0550-export.js |
| parseHistoryFile | 37880 | 98 | — | 0550-export.js |
| histCsvKey | 38003 | 1 | — | 0550-export.js |
| readHistoryFile | 38012 | 85 | histPinned | 0550-export.js |
| historyFileText | 38101 | 1 | — | 0550-export.js |
| exportHistory | 38104 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38128 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38133 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38141 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38151 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38157 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38166 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38184 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38214 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38237 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38249 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38260 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38298 | 7 | — | 0570-back-pause.js |
| resetKeys | 38309 | 5 | — | 0570-back-pause.js |
| resetSheet | 38314 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38339 | 12 | — | 0570-back-pause.js |
| undoReady | 38353 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38357 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38359 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38362 | 7 | — | 0570-back-pause.js |
| resetAll | 38369 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38399 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38408 | 23 | — | 0570-back-pause.js |
| defsOf | 38431 | 1 | — | 0570-back-pause.js |
| namesGone | 38433 | 10 | — | 0570-back-pause.js |
| putBackLater | 38446 | 7 | — | 0570-back-pause.js |
| lostSheet | 38455 | 10 | — | 0570-back-pause.js |
| resetUndo | 38465 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38526 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38535 | 4 | — | 0570-back-pause.js |
| plainObj | 38539 | 1 | — | 0570-back-pause.js |
| keptInner | 38541 | 1 | — | 0570-back-pause.js |
| nameOk | 38543 | 1 | — | 0570-back-pause.js |
| textOk | 38544 | 1 | — | 0570-back-pause.js |
| defVarOk | 38545 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38546 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38549 | 2 | — | 0570-back-pause.js |
| backupValue | 38552 | 57 | — | 0570-back-pause.js |
| backupCheck | 38612 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38661 | 4 | — | 0570-back-pause.js |
| utf8Size | 38686 | 10 | — | 0570-back-pause.js |
| megabytes | 38696 | 1 | — | 0570-back-pause.js |
| groupedInt | 38697 | 1 | — | 0570-back-pause.js |
| backupOver | 38699 | 35 | — | 0570-back-pause.js |
| backupData | 38735 | 24 | — | 0570-back-pause.js |
| backupExport | 38759 | 31 | — | 0570-back-pause.js |
| backupSaved | 38791 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38805 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38823 | 13 | — | 0570-back-pause.js |
| backupArrived | 38837 | 7 | — | 0570-back-pause.js |
| backupSheet | 38845 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38875 | 1 | — | 0570-back-pause.js |
| defineEach | 38877 | 13 | — | 0570-back-pause.js |
| backupApply | 38890 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38941 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38942 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38975 | 3 | — | 0580-boot.js |
| activeSkin | 38978 | 1 | — | 0580-boot.js |
| skinFace | 38980 | 6 | — | 0580-boot.js |
| openSettingAt | 38987 | 8 | — | 0580-boot.js |
| openThemes | 38996 | 5 | — | 0580-boot.js |
| closeSkinTip | 39006 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39007 | 21 | skinTip | 0580-boot.js |
| tellBars | 39031 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39041 | 7 | — | 0580-boot.js |
| addKeyHint | 39049 | 4 | — | 0580-boot.js |
| syncKeyHints | 39053 | 6 | — | 0580-boot.js |
| fitKeyHints | 39061 | 13 | — | 0580-boot.js |
| applyTheme | 39075 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39106 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39131 | 19 | — | 0580-boot.js |
| chooseLanguage | 39153 | 5 | — | 0580-boot.js |
| langAutoLabel | 39159 | 5 | — | 0580-boot.js |
| langAutoNote | 39164 | 1 | — | 0580-boot.js |
| setLanguage | 39165 | 25 | — | 0580-boot.js |
| laterScript | 39218 | 21 | — | 0580-boot.js |
| holdTaps | 39240 | 8 | — | 0580-boot.js |
| boot | 39248 | 33 | — | 0580-boot.js |
| startupMark | 39286 | 8 | — | 0580-boot.js |
| startEngine | 39301 | 44 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39345 | 7 | — | 0580-boot.js |
