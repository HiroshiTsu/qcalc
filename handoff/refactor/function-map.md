# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,951、ページの関数の一番上の関数 1,645、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22991 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30881 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29912 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24378 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5173 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22735 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25816 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27780 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34444 | 208 | settings | 0520-settings.js |
| openPlot | 13622 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31633 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| curveSolidShape | 16545 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25030 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21821 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32692 | 189 | tools | 0480-tools-1.js |
| openWhole | 8960 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19139 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20814 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19905 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16768 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21613 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11329 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29512 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26169 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32434 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16288 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17331 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4648 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16040 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14320 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11497 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1790 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2781 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28014 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1634 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10690 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1797 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2286 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2522 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26341 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8083 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2746 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26469 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29785 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1794 | 48 | 2 | keepLine, releaseKept |
| histSel | 1772 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1799 | 7 | 2 | liveCell, liveCellOff |
| page | 2081 | 7 | 2 | setPage, settingsChanged |
| sugData | 12446 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1774 | 5 | 2 | memAdd, memOp |
| backupTip | 36578 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1772 | 4 | 2 | closeNews, showNews |
| fromBand | 1800 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5139 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5139 | 3 | 2 | commit, commitWork |
| skinTip | 36643 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1772 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1799 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1870 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1798 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5139 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11880 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12446 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35286 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3424 | 11 | 1 | startEngine |
| ansNos | 1652 | 10 | 1 | setAnsNos |
| PRO | 1200 | 6 | 1 | proChanged |
| keysFolded | 2330 | 6 | 1 | foldKeys |
| dualKeys | 2286 | 5 | 1 | applyDualKeys |
| histTouching | 1813 | 4 | 1 | histTouchEnd |
| rpnKeys | 2241 | 4 | 1 | buildKeypad |
| digitsSeen | 27218 | 4 | 1 | digitsMark |
| histReveal | 1803 | 3 | 1 | revealHistLine |
| pinch | 1930 | 3 | 1 | bindPinch |
| engineName | 34799 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1798 | 2 | 1 | showPreview |
| progEl | 2458 | 2 | 1 | progBand |
| previewTimer | 3424 | 2 | 1 | exprChanged |
| busyTimer | 5139 | 2 | 1 | commitWork |
| flashTimer | 5459 | 2 | 1 | flashRecorded |
| heldTimer | 377 | 1 | 1 | heldNote |
| fitScales | 807 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 336 | 1 | — | 0020-helpers.js |
| trf | 339 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| toast | 349 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 378 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 383 | 7 | toastTimer | 0020-helpers.js |
| copyText | 392 | 4 | — | 0020-helpers.js |
| openUrl | 396 | 4 | — | 0020-helpers.js |
| manualLang | 410 | 1 | — | 0020-helpers.js |
| manualUrl | 411 | 1 | — | 0020-helpers.js |
| manualPdf | 412 | 1 | — | 0020-helpers.js |
| loadManual | 413 | 11 | — | 0020-helpers.js |
| openManualWeb | 425 | 4 | — | 0020-helpers.js |
| openManual | 430 | 13 | — | 0020-helpers.js |
| renderManual | 443 | 32 | — | 0020-helpers.js |
| manualGo | 475 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 575 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 785 | 1 | — | 0040-settings.js |
| clampText | 786 | 1 | — | 0040-settings.js |
| textFactor | 787 | 1 | — | 0040-settings.js |
| textScale | 788 | 1 | — | 0040-settings.js |
| histScale | 789 | 1 | — | 0040-settings.js |
| wrapMode | 797 | 1 | — | 0040-settings.js |
| wrapChars | 798 | 1 | — | 0040-settings.js |
| applyWrap | 799 | 5 | — | 0040-settings.js |
| applyTextSize | 808 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 824 | 5 | refitT | 0040-settings.js |
| setTextFactor | 831 | 8 | — | 0040-settings.js |
| saveSettings | 889 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 909 | 4 | — | 0050-number-format.js |
| localeFormat | 916 | 11 | — | 0050-number-format.js |
| groupLike | 934 | 14 | — | 0050-number-format.js |
| applyNumFmt | 949 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 981 | 14 | — | 0050-number-format.js |
| isDigit | 995 | 1 | — | 0050-number-format.js |
| ungroupDots | 1001 | 5 | — | 0050-number-format.js |
| unApart | 1009 | 1 | — | 0050-number-format.js |
| toInternal | 1010 | 12 | — | 0050-number-format.js |
| basedPoint | 1023 | 1 | — | 0050-number-format.js |
| toDisplay | 1026 | 1 | — | 0050-number-format.js |
| answerDisplay | 1028 | 1 | — | 0050-number-format.js |
| withSigns | 1029 | 7 | — | 0050-number-format.js |
| displayed | 1036 | 8 | — | 0050-number-format.js |
| mathSource | 1061 | 13 | — | 0050-number-format.js |
| commaMath | 1075 | 17 | — | 0050-number-format.js |
| decSign | 1093 | 1 | — | 0050-number-format.js |
| digitSpaces | 1105 | 25 | — | 0050-number-format.js |
| groupedRun | 1133 | 11 | — | 0050-number-format.js |
| barsProblem | 1147 | 5 | — | 0050-number-format.js |
| formatProblem | 1153 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1201 | 8 | — | 0060-pro.js |
| proOffered | 1209 | 1 | — | 0060-pro.js |
| hasPro | 1210 | 1 | — | 0060-pro.js |
| proGate | 1281 | 6 | — | 0060-pro.js |
| maxPrecision | 1287 | 1 | — | 0060-pro.js |
| try3dLeft | 1297 | 4 | — | 0060-pro.js |
| can3d | 1301 | 1 | — | 0060-pro.js |
| may3d | 1303 | 1 | — | 0060-pro.js |
| open3dOk | 1305 | 6 | — | 0060-pro.js |
| startTry3d | 1311 | 6 | — | 0060-pro.js |
| endTry3d | 1318 | 7 | — | 0060-pro.js |
| showTry3d | 1325 | 1 | — | 0060-pro.js |
| trycadLeft | 1330 | 1 | — | 0060-pro.js |
| trycadMark | 1334 | 1 | — | 0060-pro.js |
| trycadWasOn | 1335 | 1 | — | 0060-pro.js |
| cadOk | 1336 | 12 | — | 0060-pro.js |
| endTrycad | 1348 | 6 | — | 0060-pro.js |
| left3d | 1356 | 6 | — | 0060-pro.js |
| reviewApi | 1386 | 4 | — | 0060-pro.js |
| reviewRec | 1390 | 1 | — | 0060-pro.js |
| installTime | 1398 | 6 | — | 0060-pro.js |
| reviewWhy | 1405 | 22 | — | 0060-pro.js |
| reviewMoment | 1428 | 6 | — | 0060-pro.js |
| askReview | 1434 | 6 | — | 0060-pro.js |
| reviewNote | 1440 | 1 | — | 0060-pro.js |
| noteUse | 1446 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1451 | 9 | — | 0060-pro.js |
| reviewDone | 1461 | 7 | — | 0060-pro.js |
| decimalsOnly | 1475 | 1 | — | 0060-pro.js |
| optsFor | 1476 | 4 | — | 0060-pro.js |
| addNotes | 1483 | 4 | — | 0060-pro.js |
| exactBeside | 1490 | 4 | — | 0060-pro.js |
| plainerForms | 1494 | 17 | — | 0060-pro.js |
| engineOpts | 1511 | 7 | — | 0060-pro.js |
| timeLimit | 1541 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1559 | 14 | — | 0070-history.js |
| histLineCheck | 1599 | 16 | — | 0070-history.js |
| validAnsNo | 1615 | 1 | — | 0070-history.js |
| histNoOf | 1633 | 1 | — | 0070-history.js |
| numberLines | 1636 | 6 | histNo | 0070-history.js |
| ansSkip | 1651 | 1 | — | 0070-history.js |
| setAnsNos | 1660 | 4 | ansNos | 0070-history.js |
| ansOf | 1666 | 13 | — | 0070-history.js |
| ansFollowHistory | 1681 | 9 | — | 0070-history.js |
| ansOfNow | 1691 | 7 | — | 0070-history.js |
| keepAsAns | 1700 | 15 | — | 0070-history.js |
| ansNowIndex | 1716 | 6 | — | 0070-history.js |
| ansNowAt | 1723 | 6 | — | 0070-history.js |
| toAsk | 1744 | 1 | — | 0070-history.js |
| askUses | 1745 | 16 | — | 0070-history.js |
| saveHistoryNow | 1762 | 1 | — | 0070-history.js |
| trimHistory | 1765 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1824 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1830 | 1 | — | 0080-elements-1.js |
| histUser | 1831 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1832 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1858 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1873 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1884 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1906 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1912 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1931 | 1 | — | 0080-elements-1.js |
| pinchApply | 1934 | 9 | — | 0080-elements-1.js |
| freezeLong | 1947 | 9 | — | 0080-elements-1.js |
| thawLong | 1956 | 1 | — | 0080-elements-1.js |
| bindPinch | 1957 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2067 | 1 | — | 0080-elements-1.js |
| makeKey | 2106 | 45 | — | 0080-elements-1.js |
| bindPress | 2154 | 26 | — | 0080-elements-1.js |
| openVarPop | 2183 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2197 | 1 | — | 0080-elements-1.js |
| symPage | 2201 | 23 | — | 0080-elements-1.js |
| symFields | 2225 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2242 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2288 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2311 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2312 | 12 | — | 0080-elements-1.js |
| foldKeys | 2331 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2347 | 35 | — | 0080-elements-1.js |
| setPage | 2382 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2395 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2408 | 9 | — | 0080-elements-1.js |
| progOn | 2428 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2429 | 4 | — | 0080-elements-1.js |
| progType | 2434 | 7 | — | 0080-elements-1.js |
| progInt | 2442 | 5 | — | 0080-elements-1.js |
| progParts | 2447 | 11 | — | 0080-elements-1.js |
| progBand | 2459 | 10 | progEl | 0080-elements-1.js |
| progSave | 2469 | 1 | — | 0080-elements-1.js |
| rpnClean | 2485 | 10 | — | 0080-elements-1.js |
| rpnItem | 2496 | 8 | — | 0080-elements-1.js |
| rpnLine | 2505 | 1 | — | 0080-elements-1.js |
| rpnFill | 2507 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2514 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2521 | 1 | — | 0080-elements-1.js |
| rpnSave | 2523 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2524 | 1 | — | 0080-elements-1.js |
| rpnKey | 2528 | 7 | — | 0080-elements-1.js |
| rpnArg | 2538 | 14 | — | 0080-elements-1.js |
| rpnWork | 2555 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2565 | 1 | — | 0080-elements-1.js |
| rpnTake | 2566 | 15 | — | 0080-elements-1.js |
| rpnOp | 2581 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2606 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2617 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2628 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2634 | 7 | — | 0080-elements-1.js |
| rpnShown | 2645 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2658 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2689 | 6 | — | 0080-elements-1.js |
| progRefresh | 2696 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2701 | 37 | — | 0080-elements-1.js |
| offerUndo | 2747 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2752 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2770 | 8 | — | 0080-elements-1.js |
| tgt | 2782 | 1 | — | 0080-elements-1.js |
| targetChanged | 2783 | 1 | — | 0080-elements-1.js |
| boxSelected | 2785 | 1 | — | 0080-elements-1.js |
| insert | 2786 | 32 | — | 0080-elements-1.js |
| naturalKey | 2823 | 17 | — | 0080-elements-1.js |
| naturalMove | 2842 | 11 | — | 0080-elements-1.js |
| mlOn | 2860 | 1 | — | 0080-elements-1.js |
| mlSetup | 2871 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2900 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2902 | 1 | — | 0080-elements-1.js |
| mlFromField | 2905 | 12 | — | 0080-elements-1.js |
| mlChanged | 2918 | 12 | — | 0080-elements-1.js |
| mlWords | 2931 | 5 | — | 0080-elements-1.js |
| mlTeX | 2941 | 15 | — | 0080-elements-1.js |
| mlInsert | 2957 | 11 | — | 0080-elements-1.js |
| mlAction | 2969 | 9 | — | 0080-elements-1.js |
| action | 2978 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3068 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3186 | 14 | — | 0080-elements-1.js |
| autosize | 3200 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3222 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3229 | 15 | — | 0080-elements-1.js |
| revealX | 3244 | 15 | — | 0080-elements-1.js |
| focusExpr | 3259 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3277 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3317 | 1 | — | 0086-key-modes.js |
| kmParen | 3319 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3325 | 5 | — | 0086-key-modes.js |
| kmPlace | 3332 | 4 | — | 0086-key-modes.js |
| kmBuild | 3336 | 15 | — | 0086-key-modes.js |
| kmSet | 3351 | 4 | — | 0086-key-modes.js |
| kmSync | 3356 | 18 | — | 0086-key-modes.js |
| kmLeave | 3375 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3379 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3397 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3408 | 6 | — | 0090-elements-2.js |
| normalizeField | 3414 | 7 | — | 0090-elements-2.js |
| noteField | 3431 | 9 | — | 0090-elements-2.js |
| stepField | 3440 | 13 | — | 0090-elements-2.js |
| syncTyping | 3455 | 1 | — | 0090-elements-2.js |
| exprChanged | 3456 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3477 | 1 | — | 0090-elements-2.js |
| asRead | 3478 | 1 | — | 0090-elements-2.js |
| treeProblem | 3480 | 17 | — | 0090-elements-2.js |
| isOpen | 3498 | 1 | — | 0090-elements-2.js |
| updateMathView | 3502 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3532 | 8 | — | 0090-elements-2.js |
| mathMarks | 3543 | 9 | — | 0090-elements-2.js |
| naturalSource | 3555 | 8 | — | 0090-elements-2.js |
| revealAt | 3563 | 10 | — | 0090-elements-2.js |
| revealIn | 3574 | 5 | — | 0090-elements-2.js |
| inputNotes | 3611 | 74 | — | 0090-elements-2.js |
| withNotes | 3687 | 10 | — | 0090-elements-2.js |
| previewFor | 3699 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3724 | 9 | — | 0090-elements-2.js |
| previewRefs | 3736 | 9 | — | 0090-elements-2.js |
| runPreview | 3745 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3782 | 16 | — | 0090-elements-2.js |
| shownText | 3799 | 6 | — | 0090-elements-2.js |
| displayResult | 3805 | 6 | — | 0090-elements-2.js |
| copyResultText | 3813 | 5 | — | 0090-elements-2.js |
| latexOf | 3821 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3855 | 20 | — | 0090-elements-2.js |
| ungroupText | 3877 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3883 | 4 | — | 0090-elements-2.js |
| resultText | 3887 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3898 | 40 | — | 0090-elements-2.js |
| supText | 3951 | 1 | — | 0090-elements-2.js |
| topApprox | 3953 | 13 | — | 0090-elements-2.js |
| resultLines | 3967 | 7 | — | 0090-elements-2.js |
| hasUnits | 3975 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3981 | 7 | — | 0090-elements-2.js |
| numberNodes | 3991 | 41 | — | 0090-elements-2.js |
| plainInto | 4033 | 14 | — | 0090-elements-2.js |
| groupText | 4053 | 14 | — | 0090-elements-2.js |
| mathWords | 4071 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4135 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4166 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4203 | 7 | — | 0090-elements-2.js |
| showResult | 4210 | 20 | — | 0090-elements-2.js |
| showReply | 4230 | 1 | — | 0090-elements-2.js |
| fitLines | 4233 | 33 | — | 0090-elements-2.js |
| isMathWord | 4269 | 1 | — | 0090-elements-2.js |
| mathResult | 4272 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4412 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4413 | 6 | — | 0090-elements-2.js |
| localMessage | 4419 | 13 | — | 0090-elements-2.js |
| sayable | 4440 | 1 | — | 0090-elements-2.js |
| POLE | 4441 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4442 | 1 | — | 0090-elements-2.js |
| typedCall | 4444 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4448 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4459 | 1 | — | 0100-giac-1.js |
| casKind | 4463 | 4 | — | 0100-giac-1.js |
| lateReply | 4467 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4469 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4480 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4481 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4491 | 7 | — | 0100-giac-1.js |
| casHint | 4499 | 13 | — | 0100-giac-1.js |
| casLoad | 4515 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4519 | 9 | — | 0100-giac-1.js |
| casFailText | 4530 | 1 | — | 0100-giac-1.js |
| casPlain | 4537 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4538 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4543 | 6 | — | 0100-giac-1.js |
| casChecks | 4552 | 1 | — | 0100-giac-1.js |
| casSame | 4553 | 1 | — | 0100-giac-1.js |
| casClose | 4553 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4554 | 1 | — | 0100-giac-1.js |
| casCheck | 4554 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4561 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4591 | 21 | — | 0100-giac-1.js |
| casAngled | 4617 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4623 | 12 | — | 0100-giac-1.js |
| casSigned | 4638 | 9 | — | 0100-giac-1.js |
| casTry | 4648 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4794 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4817 | 64 | — | 0100-giac-1.js |
| whyNone | 4882 | 6 | — | 0100-giac-1.js |
| topArgs | 4889 | 10 | — | 0100-giac-1.js |
| orderNote | 4901 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4904 | 1 | — | 0100-giac-1.js |
| engineForm | 4905 | 1 | — | 0100-giac-1.js |
| exactAgain | 4916 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4927 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4965 | 15 | — | 0100-giac-1.js |
| quantityName | 4980 | 1 | — | 0100-giac-1.js |
| dimText | 4982 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4994 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4999 | 25 | — | 0100-giac-1.js |
| showPreview | 5032 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5044 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5045 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5046 | 36 | — | 0100-giac-1.js |
| inchHint | 5085 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5096 | 1 | — | 0100-giac-1.js |
| symbolNote | 5099 | 21 | — | 0100-giac-1.js |
| inchNote | 5120 | 11 | — | 0100-giac-1.js |
| cutMessage | 5132 | 6 | — | 0100-giac-1.js |
| commit | 5154 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5170 | 3 | — | 0100-giac-1.js |
| commitWork | 5173 | 265 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5453 | 1 | — | 0100-giac-1.js |
| keptStale | 5454 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5456 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5460 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5467 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5513 | 19 | — | 0100-giac-1.js |
| releaseKept | 5534 | 31 | kept | 0100-giac-1.js |
| keptCut | 5571 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5622 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5647 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5657 | 16 | — | 0100-giac-1.js |
| definitionMade | 5673 | 24 | — | 0100-giac-1.js |
| setInput | 5697 | 11 | — | 0100-giac-1.js |
| hasAns | 5714 | 1 | — | 0110-giac-2.js |
| ansResolved | 5715 | 14 | — | 0110-giac-2.js |
| ansAgain | 5734 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5758 | 7 | — | 0110-giac-2.js |
| announce | 5790 | 7 | — | 0110-giac-2.js |
| formBoxes | 5823 | 1 | — | 0110-giac-2.js |
| cfRow | 5825 | 1 | — | 0110-giac-2.js |
| cfCol | 5826 | 1 | — | 0110-giac-2.js |
| cfOp | 5827 | 1 | — | 0110-giac-2.js |
| cfBig | 5828 | 1 | — | 0110-giac-2.js |
| cfT | 5829 | 1 | — | 0110-giac-2.js |
| cfLbl | 5830 | 1 | — | 0110-giac-2.js |
| textWidth | 5930 | 1 | — | 0110-giac-2.js |
| cfTeX | 5932 | 1 | — | 0110-giac-2.js |
| renderTeX | 5933 | 4 | — | 0110-giac-2.js |
| scanBox | 5941 | 11 | — | 0110-giac-2.js |
| boxText | 5953 | 5 | — | 0110-giac-2.js |
| asUnknown | 5961 | 5 | — | 0110-giac-2.js |
| formUnknown | 5969 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5971 | 9 | — | 0110-giac-2.js |
| formVar | 5981 | 5 | — | 0110-giac-2.js |
| formValue | 5986 | 10 | — | 0110-giac-2.js |
| eqNames | 5997 | 4 | — | 0110-giac-2.js |
| countEq | 6001 | 1 | — | 0110-giac-2.js |
| formProblems | 6003 | 36 | — | 0110-giac-2.js |
| formMissing | 6040 | 9 | — | 0110-giac-2.js |
| openForm | 6050 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6173 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6235 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6259 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6309 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6313 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6348 | 7 | — | 0110-giac-2.js |
| showCellPos | 6355 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6360 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6388 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6398 | 1 | — | 0110-giac-2.js |
| buildEquations | 6399 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6433 | 2 | — | 0110-giac-2.js |
| removeEquation | 6435 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6446 | 6 | — | 0110-giac-2.js |
| eqSide | 6453 | 5 | — | 0110-giac-2.js |
| solveExpr | 6458 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6472 | 4 | — | 0110-giac-2.js |
| closeForm | 6476 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6488 | 4 | — | 0110-giac-2.js |
| focusBox | 6495 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6504 | 11 | — | 0110-giac-2.js |
| formEnter | 6518 | 17 | — | 0110-giac-2.js |
| formChanged | 6535 | 68 | — | 0110-giac-2.js |
| revealResult | 6607 | 14 | — | 0110-giac-2.js |
| formInsert | 6622 | 17 | — | 0110-giac-2.js |
| formCalculate | 6639 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6672 | 8 | — | 0110-giac-2.js |
| formRestore | 6680 | 8 | — | 0110-giac-2.js |
| formRemember | 6689 | 19 | — | 0110-giac-2.js |
| keepDraft | 6711 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6716 | 5 | — | 0110-giac-2.js |
| formStep | 6722 | 14 | — | 0110-giac-2.js |
| formClear | 6736 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6747 | 23 | — | 0110-giac-2.js |
| matrixCells | 6771 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6781 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6794 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6811 | 11 | — | 0110-giac-2.js |
| pasteValue | 6824 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6832 | 10 | — | 0110-giac-2.js |
| pastedValues | 6843 | 12 | — | 0110-giac-2.js |
| pasteText | 6857 | 6 | — | 0110-giac-2.js |
| clipApi | 6866 | 1 | — | 0110-giac-2.js |
| clipShow | 6869 | 4 | — | 0110-giac-2.js |
| clipLook | 6873 | 8 | — | 0110-giac-2.js |
| clipPaste | 6881 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6894 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6961 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6970 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6999 | 27 | — | 0110-giac-2.js |
| parseBlock | 7026 | 17 | — | 0110-giac-2.js |
| formPaste | 7043 | 42 | — | 0110-giac-2.js |
| splitTop | 7087 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7098 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7141 | 9 | — | 0110-giac-2.js |
| hasX | 7156 | 1 | — | 0110-giac-2.js |
| r6 | 7157 | 1 | — | 0110-giac-2.js |
| eqVars | 7158 | 4 | — | 0110-giac-2.js |
| formGraphable | 7162 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7182 | 12 | — | 0110-giac-2.js |
| around | 7194 | 1 | — | 0110-giac-2.js |
| pairText | 7195 | 1 | — | 0110-giac-2.js |
| formGraph | 7196 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7280 | 11 | — | 0120-giac-3.js |
| plotSystem | 7292 | 15 | — | 0120-giac-3.js |
| matrixRows | 7318 | 15 | — | 0120-giac-3.js |
| graphRoute | 7333 | 39 | — | 0120-giac-3.js |
| graphOf | 7372 | 23 | — | 0120-giac-3.js |
| graphLabel | 7396 | 2 | — | 0120-giac-3.js |
| plottable | 7403 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7412 | 1 | — | 0120-giac-3.js |
| beforeClose | 7414 | 4 | — | 0120-giac-3.js |
| selectBox | 7420 | 17 | — | 0120-giac-3.js |
| firstPart | 7439 | 1 | — | 0120-giac-3.js |
| referenceParts | 7453 | 1 | — | 0120-giac-3.js |
| referenceText | 7454 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7455 | 1 | — | 0120-giac-3.js |
| lineRefs | 7457 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7458 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7485 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7492 | 20 | — | 0120-giac-3.js |
| putAns | 7515 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7526 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7528 | 1 | — | 0120-giac-3.js |
| hasConstant | 7559 | 4 | — | 0120-giac-3.js |
| rowValue | 7564 | 9 | — | 0120-giac-3.js |
| insertText | 7576 | 1 | — | 0120-giac-3.js |
| wrapValue | 7577 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7580 | 7 | — | 0120-giac-3.js |
| roundHowText | 7588 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7594 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7600 | 1 | — | 0120-giac-3.js |
| sureZeros | 7605 | 5 | — | 0120-giac-3.js |
| farFrom | 7611 | 8 | — | 0120-giac-3.js |
| halfUlp | 7620 | 1 | — | 0120-giac-3.js |
| keptValue | 7628 | 8 | — | 0120-giac-3.js |
| applyUnc | 7638 | 1 | — | 0120-giac-3.js |
| settlePM | 7643 | 1 | — | 0120-giac-3.js |
| settleUnc | 7648 | 22 | — | 0120-giac-3.js |
| pmRight | 7687 | 1 | — | 0120-giac-3.js |
| lossKind | 7688 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7703 | 1 | — | 0120-giac-3.js |
| lossFound | 7707 | 18 | — | 0120-giac-3.js |
| settleLoss | 7727 | 35 | — | 0120-giac-3.js |
| lossPreview | 7764 | 6 | — | 0120-giac-3.js |
| decParts | 7772 | 1 | — | 0120-giac-3.js |
| sigDigits | 7774 | 1 | — | 0120-giac-3.js |
| roundSig | 7776 | 1 | — | 0120-giac-3.js |
| decAgree | 7778 | 1 | — | 0120-giac-3.js |
| curPrecision | 7780 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7784 | 1 | — | 0120-giac-3.js |
| ansBack | 7800 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7818 | 1 | — | 0120-giac-3.js |
| bigGet | 7824 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7827 | 1 | — | 0120-giac-3.js |
| bigTried | 7828 | 1 | — | 0120-giac-3.js |
| hpGet | 7829 | 1 | — | 0120-giac-3.js |
| selUnc | 7833 | 5 | — | 0120-giac-3.js |
| lineUsable | 7839 | 1 | — | 0120-giac-3.js |
| refApprox | 7841 | 6 | — | 0120-giac-3.js |
| refineRefs | 7851 | 36 | — | 0120-giac-3.js |
| askExact | 7893 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7901 | 10 | — | 0120-giac-3.js |
| knowSure | 7913 | 26 | — | 0120-giac-3.js |
| sureRefs | 7940 | 1 | — | 0120-giac-3.js |
| lineAgain | 7946 | 1 | — | 0120-giac-3.js |
| ungrouped | 7947 | 1 | — | 0120-giac-3.js |
| bigExact | 7948 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7989 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8001 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8007 | 4 | — | 0120-giac-3.js |
| insertResult | 8012 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8050 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8059 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8061 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8067 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8068 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8076 | 1 | — | 0120-giac-3.js |
| renderHistory | 8084 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8123 | 4 | — | 0120-giac-3.js |
| drawOlder | 8127 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8142 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8146 | 12 | — | 0120-giac-3.js |
| historyItem | 8159 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8222 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8248 | 16 | — | 0120-giac-3.js |
| oneItems | 8270 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8271 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8272 | 11 | — | 0120-giac-3.js |
| oneLines | 8283 | 14 | — | 0120-giac-3.js |
| edgeFade | 8299 | 6 | — | 0120-giac-3.js |
| fadeSel | 8309 | 1 | — | 0120-giac-3.js |
| fadesIn | 8310 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8323 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8332 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8362 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8413 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8414 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8422 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8457 | 1 | — | 0120-giac-3.js |
| historyMenu | 8458 | 93 | — | 0120-giac-3.js |
| functionOfX | 8554 | 8 | — | 0120-giac-3.js |
| outerParens | 8563 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8582 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8641 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8651 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8661 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8674 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8678 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8690 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8692 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8705 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8708 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8728 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8734 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8735 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8742 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8772 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8773 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8777 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8795 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8913 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8960 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9146 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9208 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9240 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9261 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10375 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10389 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10392 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10398 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10399 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10416 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10420 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10421 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10433 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10443 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10505 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10545 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10674 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10716 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10723 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10724 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10736 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10737 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10738 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10739 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10745 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10771 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10779 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10845 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10887 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10896 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10905 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10914 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10924 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10938 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10954 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10959 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10971 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10972 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10974 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10977 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10983 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10996 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10997 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10999 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11006 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11024 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11035 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11040 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11054 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11070 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11084 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11085 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11134 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11136 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11179 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11197 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11205 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11226 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11227 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11240 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11256 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11290 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11304 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11311 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11312 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11324 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11329 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11489 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11499 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11517 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11526 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11547 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11553 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11574 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11580 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11590 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11605 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11637 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11642 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11681 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11711 | 4 | — | 0150-a-line-of-the.js |
| layers | 11715 | 17 | — | 0150-a-line-of-the.js |
| panel | 11734 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11779 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11852 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11860 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11881 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11886 | 14 | — | 0160-examples.js |
| runStarter | 11900 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11910 | 1 | — | 0160-examples.js |
| useExample | 12052 | 5 | — | 0160-examples.js |
| openExamples | 12057 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12091 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12131 | 7 | — | 0170-catalogs.js |
| catName | 12175 | 1 | — | 0170-catalogs.js |
| openCatalog | 12294 | 73 | — | 0170-catalogs.js |
| localName | 12372 | 6 | — | 0170-catalogs.js |
| catalogRow | 12378 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12419 | 11 | — | 0170-catalogs.js |
| useItem | 12430 | 5 | — | 0170-catalogs.js |
| unitText | 12472 | 5 | — | 0170-catalogs.js |
| loadSugData | 12477 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12484 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12512 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12528 | 15 | — | 0170-catalogs.js |
| unitsIn | 12545 | 14 | — | 0170-catalogs.js |
| unitNote | 12559 | 1 | — | 0170-catalogs.js |
| conversionChips | 12594 | 13 | — | 0170-catalogs.js |
| nameChips | 12609 | 40 | — | 0170-catalogs.js |
| unitCategory | 12650 | 4 | — | 0170-catalogs.js |
| showSuggest | 12654 | 11 | — | 0170-catalogs.js |
| applySuggest | 12666 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12687 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12729 | 62 | — | 0170-catalogs.js |
| argContext | 12797 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12815 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12851 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12879 | 1 | — | 0180-plot.js |
| topParts | 12881 | 12 | — | 0180-plot.js |
| topEquals | 12894 | 9 | — | 0180-plot.js |
| polarText | 12904 | 1 | — | 0180-plot.js |
| lineItems | 12906 | 28 | — | 0180-plot.js |
| equal2dKey | 12938 | 1 | — | 0180-plot.js |
| equal2dFor | 12939 | 9 | — | 0180-plot.js |
| plotItems | 12948 | 7 | — | 0180-plot.js |
| itemDefines | 12958 | 1 | — | 0180-plot.js |
| boxKind | 12973 | 1 | — | 0180-plot.js |
| tRange | 12975 | 1 | — | 0180-plot.js |
| sampleCurve | 12977 | 27 | — | 0180-plot.js |
| marchCells | 13006 | 48 | — | 0180-plot.js |
| gridAxis | 13054 | 1 | — | 0180-plot.js |
| computeImplicit | 13056 | 50 | — | 0180-plot.js |
| implicitWindow | 13107 | 8 | — | 0180-plot.js |
| shownExpr | 13118 | 1 | — | 0180-plot.js |
| setItems | 13119 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13159 | 1 | — | 0190-sliders.js |
| sliderLetters | 13161 | 10 | — | 0190-sliders.js |
| withSliders | 13172 | 4 | — | 0190-sliders.js |
| sliderOf | 13179 | 9 | — | 0190-sliders.js |
| sliderSet | 13188 | 5 | — | 0190-sliders.js |
| sliderValues | 13193 | 5 | — | 0190-sliders.js |
| sliderShown | 13198 | 1 | — | 0190-sliders.js |
| sliderBox | 13201 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13329 | 22 | — | 0190-sliders.js |
| sliderGif | 13353 | 39 | — | 0190-sliders.js |
| frameWithBand | 13393 | 12 | — | 0190-sliders.js |
| closedCurve | 13407 | 6 | — | 0190-sliders.js |
| selfCrossings | 13419 | 35 | — | 0190-sliders.js |
| crossesItself | 13454 | 38 | — | 0190-sliders.js |
| overlapShare | 13495 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13531 | 1 | — | 0190-sliders.js |
| curveValue | 13532 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13548 | 23 | — | 0190-sliders.js |
| computeCurves | 13571 | 12 | — | 0190-sliders.js |
| curvesBox | 13584 | 8 | — | 0190-sliders.js |
| drawCurves | 13592 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13612 | 10 | — | 0190-sliders.js |
| openPlot | 13622 | 207 | — | 0190-sliders.js |
| openPlotWith | 13837 | 30 | — | 0190-sliders.js |
| askEngine | 13872 | 4 | — | 0190-sliders.js |
| askNumber | 13881 | 4 | — | 0190-sliders.js |
| askText | 13887 | 1 | — | 0190-sliders.js |
| withoutC | 13891 | 8 | — | 0190-sliders.js |
| applyPending | 13900 | 45 | — | 0190-sliders.js |
| compute | 13945 | 98 | — | 0190-sliders.js |
| autoView | 14043 | 50 | — | 0190-sliders.js |
| ctlRoom | 14094 | 4 | — | 0190-sliders.js |
| withoutRoom | 14099 | 5 | — | 0190-sliders.js |
| gifRoom | 14105 | 5 | — | 0190-sliders.js |
| niceStep | 14110 | 6 | — | 0190-sliders.js |
| fmt | 14117 | 7 | — | 0190-sliders.js |
| gridValues | 14126 | 8 | — | 0190-sliders.js |
| viewOk | 14135 | 4 | — | 0190-sliders.js |
| draw | 14139 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14250 | 27 | — | 0190-sliders.js |
| shortValue | 14279 | 10 | — | 0190-sliders.js |
| zoom | 14289 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14320 | 134 | — | 0190-sliders.js |
| showPoint | 14454 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14480 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14528 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14529 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14534 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14550 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14554 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14555 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14570 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14599 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14609 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14630 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14682 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14686 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14687 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14689 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14693 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14704 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14715 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14725 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14751 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14767 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14788 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14795 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14802 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14821 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14839 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14841 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14854 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14881 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14883 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14888 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14901 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14909 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14911 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14931 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14954 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14960 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14967 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14986 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15017 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15029 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15042 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15044 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15049 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15055 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15056 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15058 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15059 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15066 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15077 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15105 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15173 | 62 | — | 0230-area.js |
| syncAreaBox | 15236 | 8 | — | 0230-area.js |
| setAreaOpen | 15246 | 11 | — | 0230-area.js |
| revToggled | 15259 | 11 | — | 0230-area.js |
| revFailed | 15278 | 6 | — | 0230-area.js |
| revLit | 15284 | 1 | — | 0230-area.js |
| revTo3d | 15285 | 25 | — | 0230-area.js |
| revHint | 15312 | 13 | — | 0230-area.js |
| revReady | 15327 | 7 | — | 0230-area.js |
| buildShapes | 15338 | 27 | — | 0230-area.js |
| buildShapes2d | 15365 | 1 | — | 0230-area.js |
| drawShape2d | 15368 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15380 | 23 | — | 0230-area.js |
| areaG | 15403 | 1 | — | 0230-area.js |
| areaTyped | 15407 | 1 | — | 0230-area.js |
| areaPairChanged | 15408 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15480 | 16 | — | 0230-area.js |
| findCrossings | 15500 | 35 | — | 0230-area.js |
| crossingsOver | 15538 | 12 | — | 0230-area.js |
| niceNumber | 15552 | 14 | — | 0230-area.js |
| short | 15566 | 1 | — | 0230-area.js |
| splitRoots | 15568 | 8 | — | 0230-area.js |
| computeArea | 15579 | 11 | — | 0230-area.js |
| areaNotDrawn | 15591 | 10 | — | 0230-area.js |
| areaKey | 15602 | 4 | — | 0230-area.js |
| showAreaMode | 15606 | 7 | — | 0230-area.js |
| setAreaMode | 15613 | 11 | — | 0230-area.js |
| revealArea | 15625 | 9 | — | 0230-area.js |
| computeAreaOnly | 15635 | 75 | — | 0230-area.js |
| seriesY | 15712 | 11 | — | 0230-area.js |
| drawArea | 15723 | 88 | — | 0230-area.js |
| fmtK | 15812 | 5 | — | 0230-area.js |
| revState | 15818 | 4 | — | 0230-area.js |
| revUndoable | 15822 | 12 | — | 0230-area.js |
| revRestore | 15834 | 7 | — | 0230-area.js |
| revOpen | 15842 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15861 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15862 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15864 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15869 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15881 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15884 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15899 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15933 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15940 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15948 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15969 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15979 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15983 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16038 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16040 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16178 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16205 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16288 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16434 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16466 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16479 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16495 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16496 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16498 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16510 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16523 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16530 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16534 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16545 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16751 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16768 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16933 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16951 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16954 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16978 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16998 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17005 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17030 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17043 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17109 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17222 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17257 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17270 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17300 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17322 | 1 | — | 0260-volume.js |
| shapeTo3d | 17324 | 7 | — | 0260-volume.js |
| buildVolume3d | 17331 | 143 | — | 0260-volume.js |
| volumeAuto | 17476 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17488 | 6 | — | 0260-volume.js |
| drawSphere | 17496 | 26 | — | 0260-volume.js |
| clearVolume | 17523 | 8 | — | 0260-volume.js |
| setVolumeShade | 17533 | 15 | — | 0260-volume.js |
| solidNow | 17556 | 7 | — | 0260-volume.js |
| showSolidValues | 17563 | 17 | — | 0260-volume.js |
| solidRefresh | 17581 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17586 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17593 | 30 | — | 0260-volume.js |
| volumeSetup | 17624 | 10 | — | 0260-volume.js |
| realRegion | 17644 | 10 | — | 0260-volume.js |
| findRealRegion | 17654 | 58 | — | 0260-volume.js |
| signChanges | 17713 | 9 | — | 0260-volume.js |
| polar | 17722 | 1 | — | 0260-volume.js |
| regionExpr | 17725 | 6 | — | 0260-volume.js |
| regionNumeric | 17733 | 10 | — | 0260-volume.js |
| regionDigits | 17744 | 1 | — | 0260-volume.js |
| regionExact | 17750 | 1 | — | 0260-volume.js |
| regionIntegral | 17753 | 9 | — | 0260-volume.js |
| aboutValue | 17763 | 1 | — | 0260-volume.js |
| computeVolume | 17766 | 32 | — | 0260-volume.js |
| encOffer | 17801 | 9 | — | 0260-volume.js |
| computeSurface | 17812 | 64 | — | 0260-volume.js |
| encD | 17899 | 1 | — | 0260-volume.js |
| encGrid | 17901 | 5 | — | 0260-volume.js |
| encParts | 17907 | 22 | — | 0260-volume.js |
| encEdge | 17931 | 14 | — | 0260-volume.js |
| nearSimples | 17946 | 12 | — | 0260-volume.js |
| nearSimple | 17958 | 1 | — | 0260-volume.js |
| shiftSq | 17960 | 1 | — | 0260-volume.js |
| encValues | 17962 | 1 | — | 0260-volume.js |
| encRound | 17964 | 39 | — | 0260-volume.js |
| encRect | 18005 | 33 | — | 0260-volume.js |
| encSum | 18040 | 28 | — | 0260-volume.js |
| encNumeric | 18070 | 6 | — | 0260-volume.js |
| encText | 18077 | 12 | — | 0260-volume.js |
| encExpr | 18091 | 13 | — | 0260-volume.js |
| encIntegral | 18106 | 20 | — | 0260-volume.js |
| encRegion | 18129 | 34 | — | 0260-volume.js |
| computeEnclosed | 18164 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18254 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18255 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18268 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18280 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18301 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18303 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18403 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18476 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18493 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18493 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18495 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18502 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18517 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18525 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18531 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18565 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18575 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18587 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18671 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18677 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18686 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18758 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18760 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18769 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18794 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18825 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18891 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18911 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18924 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18935 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18936 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18942 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18992 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18993 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18999 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19023 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19032 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19063 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19070 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19073 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19080 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19098 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19102 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19126 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19133 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19138 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19139 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19323 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19336 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19386 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19394 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19410 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19444 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19462 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19463 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19470 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19476 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19488 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19493 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19508 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19527 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19548 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19598 | 10 | — | 0290-3d-plot-1.js |
| labText | 19609 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19612 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19613 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19624 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19639 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19644 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19663 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19678 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19707 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19709 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19711 | 1 | — | 0290-3d-plot-1.js |
| digits | 19713 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19723 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19727 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19734 | 29 | — | 0290-3d-plot-1.js |
| digText | 19764 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19773 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19775 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19777 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19781 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19793 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19873 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19882 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19898 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19905 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20078 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20105 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20134 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20155 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20167 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20180 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20193 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20251 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20254 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20283 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20361 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20392 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20433 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20478 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20485 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20491 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20500 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20505 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20511 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20512 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20513 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20517 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20518 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20519 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20527 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20579 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20603 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20660 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20690 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20721 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20745 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20752 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20807 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20814 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21025 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21044 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21087 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21090 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21091 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21093 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21097 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21103 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21218 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21267 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21287 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21422 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21435 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21492 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21613 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21778 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21821 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22021 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22042 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22044 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22055 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22074 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22105 | 1 | — | 0310-3d-plot-3.js |
| pp | 22107 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22110 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22117 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22127 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22134 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22172 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22212 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22220 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22227 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22257 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22259 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22266 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22283 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22297 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22372 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22487 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22557 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22586 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22639 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22664 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22723 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22735 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22987 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22991 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23774 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23787 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23808 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23839 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24059 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24060 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24062 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24071 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24072 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24074 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24077 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24078 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24084 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24095 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24096 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24109 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24142 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24156 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24176 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24199 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24223 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24244 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24259 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24279 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24305 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24315 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24339 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24352 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24378 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24915 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24921 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24923 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24942 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25000 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25004 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25010 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25018 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25030 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25236 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25239 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25242 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25243 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25244 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25270 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25277 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25289 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25298 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25318 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25341 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25347 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25351 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25370 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25408 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25452 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25486 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25488 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25489 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25495 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25497 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25509 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25522 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25534 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25545 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25564 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25577 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25599 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25606 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25618 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25623 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25668 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25696 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25711 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25748 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25816 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26036 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26061 | 14 | — | 0380-user-definitions.js |
| noteNames | 26076 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26095 | 8 | — | 0380-user-definitions.js |
| noArgument | 26104 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26105 | 27 | — | 0380-user-definitions.js |
| renameDef | 26136 | 9 | — | 0380-user-definitions.js |
| defsNow | 26146 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26152 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26168 | 1 | — | 0380-user-definitions.js |
| openDefs | 26169 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26315 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26323 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26342 | 9 | — | 0390-exchange-rates.js |
| openRates | 26351 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26385 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26395 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26396 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26405 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26416 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26426 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26470 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26491 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26503 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26516 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26529 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26530 | 28 | — | 0400-history-search-selection.js |
| selKey | 26563 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26564 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26588 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26613 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26621 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26650 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26658 | 12 | — | 0400-history-search-selection.js |
| selMore | 26670 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26743 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26748 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26760 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26761 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26777 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26786 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26811 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26836 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26850 | 7 | — | 0410-memory-keys.js |
| showMemory | 26857 | 10 | — | 0410-memory-keys.js |
| memOp | 26873 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26890 | 3 | — | 0410-memory-keys.js |
| memAdd | 26893 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26952 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26957 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26974 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26984 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26990 | 5 | — | 0420-what-is-new.js |
| closeNews | 26997 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26998 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27049 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27072 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27073 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27076 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27087 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27089 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27118 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27128 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27133 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27142 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27192 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27194 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27210 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27219 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27228 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27246 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27268 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27286 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27295 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27312 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27315 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27321 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27330 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27340 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27351 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27375 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27396 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27397 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27411 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27417 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27423 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27438 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27542 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27549 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27577 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27583 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27592 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27599 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27606 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27608 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27614 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27619 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27624 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27625 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27626 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27635 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27640 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27651 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27658 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27682 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27685 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27702 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27733 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27740 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27743 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27746 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27750 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27761 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27780 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27999 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28017 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28019 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28027 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28030 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28039 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28046 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28053 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28081 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28082 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28086 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28098 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28112 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28174 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28207 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28295 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28308 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28341 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28405 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28407 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28445 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28452 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28454 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28455 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28457 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28457 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28459 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28461 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28464 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28468 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28468 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28470 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28471 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28472 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28474 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28476 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28489 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28493 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28494 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28498 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28557 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28567 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28577 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28675 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28749 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28798 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28872 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28912 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28918 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28976 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28983 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28985 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29005 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29006 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29007 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29009 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29012 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29013 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29059 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29074 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29078 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29084 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29090 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29136 | 1 | — | 0450-conversion.js |
| fuelFrom | 29137 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29140 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29159 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29161 | 5 | — | 0460-statistics-1.js |
| statNum | 29167 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29182 | 5 | — | 0460-statistics-1.js |
| statVal | 29191 | 4 | — | 0460-statistics-1.js |
| statPlain | 29203 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29214 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29226 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29238 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29251 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29258 | 4 | — | 0460-statistics-1.js |
| statMedian | 29268 | 1 | — | 0460-statistics-1.js |
| statSum | 29272 | 5 | — | 0460-statistics-1.js |
| statOne | 29278 | 17 | — | 0460-statistics-1.js |
| allSame | 29298 | 1 | — | 0460-statistics-1.js |
| statLine | 29301 | 17 | — | 0460-statistics-1.js |
| statR2 | 29320 | 10 | — | 0460-statistics-1.js |
| statModels | 29331 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29448 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29461 | 21 | — | 0460-statistics-1.js |
| slipKey | 29510 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29512 | 155 | — | 0460-statistics-1.js |
| importDecode | 29682 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29699 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29720 | 7 | — | 0460-statistics-1.js |
| importParse | 29728 | 33 | — | 0460-statistics-1.js |
| importFailText | 29761 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29772 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29787 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29862 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29886 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29892 | 2 | — | 0460-statistics-1.js |
| noteWord | 29896 | 1 | — | 0460-statistics-1.js |
| noteUses | 29898 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29912 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30586 | 9 | — | 0460-statistics-1.js |
| DISTS | 30596 | 7 | — | 0460-statistics-1.js |
| distCheck | 30605 | 7 | — | 0460-statistics-1.js |
| distPdf | 30613 | 14 | — | 0460-statistics-1.js |
| distMoments | 30648 | 7 | — | 0470-statistics-2.js |
| distRange | 30655 | 8 | — | 0470-statistics-2.js |
| distExpr | 30669 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30686 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30729 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30757 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30773 | 8 | — | 0470-statistics-2.js |
| tickNum | 30781 | 1 | — | 0470-statistics-2.js |
| binStep | 30785 | 10 | — | 0470-statistics-2.js |
| statPoly | 30796 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30817 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30819 | 1 | — | 0470-statistics-2.js |
| statsNow | 30825 | 1 | — | 0470-statistics-2.js |
| statsWith | 30832 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30844 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30867 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30881 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31619 | 5 | — | 0470-statistics-2.js |
| convertPane | 31626 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31633 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32045 | 1 | — | 0480-tools-1.js |
| toolMatches | 32046 | 6 | — | 0480-tools-1.js |
| toolTexts | 32057 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32070 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32079 | 4 | — | 0480-tools-1.js |
| toolMoment | 32088 | 1 | — | 0480-tools-1.js |
| toolCopy | 32089 | 1 | — | 0480-tools-1.js |
| toolKeep | 32090 | 1 | — | 0480-tools-1.js |
| toolMemo | 32092 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32093 | 1 | — | 0480-tools-1.js |
| itApi | 32094 | 8 | — | 0480-tools-1.js |
| loadCAD | 32103 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32109 | 4 | — | 0480-tools-1.js |
| cadApi | 32113 | 12 | — | 0480-tools-1.js |
| openCAD | 32125 | 4 | — | 0480-tools-1.js |
| pickCad | 32131 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32156 | 8 | — | 0480-tools-1.js |
| cadArrived | 32164 | 26 | — | 0480-tools-1.js |
| loadAR | 32191 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32194 | 4 | — | 0480-tools-1.js |
| arApi | 32200 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32207 | 3 | — | 0480-tools-1.js |
| loadTech | 32213 | 4 | — | 0480-tools-1.js |
| jsonOf | 32217 | 1 | — | 0480-tools-1.js |
| techApi | 32218 | 23 | — | 0480-tools-1.js |
| openTech | 32241 | 3 | — | 0480-tools-1.js |
| addToolLine | 32246 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32260 | 1 | — | 0480-tools-1.js |
| itKindOf | 32265 | 15 | — | 0480-tools-1.js |
| itWork | 32280 | 4 | — | 0480-tools-1.js |
| itPreview | 32285 | 8 | — | 0480-tools-1.js |
| itCommit | 32294 | 8 | — | 0480-tools-1.js |
| updateItBand | 32305 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32321 | 3 | — | 0480-tools-1.js |
| useTool | 32324 | 11 | — | 0480-tools-1.js |
| toolRow | 32335 | 5 | — | 0480-tools-1.js |
| openTools | 32340 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32406 | 2 | — | 0480-tools-1.js |
| PV | 32409 | 23 | — | 0480-tools-1.js |
| PHYS | 32434 | 144 | — | 0480-tools-1.js |
| sigDigits | 32579 | 8 | — | 0480-tools-1.js |
| sigRound | 32589 | 13 | — | 0480-tools-1.js |
| unitShow | 32603 | 1 | — | 0480-tools-1.js |
| supNum | 32604 | 1 | — | 0480-tools-1.js |
| unitDim | 32607 | 8 | — | 0480-tools-1.js |
| ownPut | 32617 | 7 | — | 0480-tools-1.js |
| closedExpr | 32627 | 1 | — | 0480-tools-1.js |
| physValue | 32628 | 15 | — | 0480-tools-1.js |
| physParse | 32644 | 6 | — | 0480-tools-1.js |
| physSolve | 32651 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32692 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32889 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32890 | 1 | — | 0480-tools-1.js |
| prRng | 32893 | 5 | — | 0480-tools-1.js |
| prGcd | 32898 | 1 | — | 0480-tools-1.js |
| prQ | 32899 | 1 | — | 0480-tools-1.js |
| prQtext | 32900 | 1 | — | 0480-tools-1.js |
| prPoly | 32903 | 9 | — | 0480-tools-1.js |
| prMake | 32913 | 75 | — | 0480-tools-1.js |
| prSteps | 32989 | 1 | — | 0480-tools-1.js |
| prAsk | 32990 | 6 | — | 0480-tools-1.js |
| prAnswer | 32997 | 8 | — | 0480-tools-1.js |
| prParts | 33006 | 7 | — | 0480-tools-1.js |
| prJudge | 33014 | 23 | — | 0480-tools-1.js |
| prHint | 33038 | 11 | — | 0480-tools-1.js |
| prRedo | 33049 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33050 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33051 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33055 | 2 | — | 0480-tools-1.js |
| prIsIT | 33057 | 1 | — | 0480-tools-1.js |
| prSub | 33058 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33059 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33060 | 76 | — | 0480-tools-1.js |
| prAskIT | 33136 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33162 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33174 | 18 | — | 0480-tools-1.js |
| prHintIT | 33193 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33221 | 32 | — | 0480-tools-1.js |
| itGoName | 33369 | 6 | — | 0490-tools-2.js |
| itGo | 33375 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33380 | 23 | — | 0490-tools-2.js |
| openITIndex | 33403 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33417 | 13 | — | 0490-tools-2.js |
| prPrint | 33430 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33440 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33550 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33634 | 1 | — | 0490-tools-2.js |
| cardOf | 33643 | 1 | — | 0490-tools-2.js |
| levelName | 33644 | 1 | — | 0490-tools-2.js |
| openLearn | 33645 | 30 | — | 0490-tools-2.js |
| cardGraph | 33676 | 34 | — | 0490-tools-2.js |
| cardExample | 33714 | 18 | — | 0490-tools-2.js |
| cardSection | 33732 | 1 | — | 0490-tools-2.js |
| symLearned | 33749 | 1 | — | 0490-tools-2.js |
| symDictInto | 33750 | 26 | — | 0490-tools-2.js |
| symExample | 33780 | 7 | — | 0490-tools-2.js |
| symSlider | 33788 | 25 | — | 0490-tools-2.js |
| openSymCard | 33814 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33841 | 33 | — | 0490-tools-2.js |
| openCard | 33875 | 34 | — | 0490-tools-2.js |
| autoArgs | 33910 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33920 | 27 | — | 0490-tools-2.js |
| keyWhere | 33951 | 8 | — | 0490-tools-2.js |
| howShown | 33959 | 1 | — | 0490-tools-2.js |
| howGo | 33960 | 1 | — | 0490-tools-2.js |
| howRow | 33961 | 9 | — | 0490-tools-2.js |
| cardForLine | 33971 | 24 | — | 0490-tools-2.js |
| cardKeys | 33996 | 1 | — | 0490-tools-2.js |
| cardHow | 34001 | 7 | — | 0490-tools-2.js |
| lsE | 34009 | 1 | — | 0490-tools-2.js |
| lsS | 34010 | 1 | — | 0490-tools-2.js |
| ownText | 34012 | 1 | — | 0490-tools-2.js |
| lessonFill | 34023 | 10 | — | 0490-tools-2.js |
| prHow | 34035 | 1 | — | 0490-tools-2.js |
| unitSheet | 34038 | 10 | — | 0490-tools-2.js |
| newestLine | 34051 | 1 | — | 0490-tools-2.js |
| openToolId | 34052 | 1 | — | 0490-tools-2.js |
| open3dTry | 34053 | 7 | — | 0490-tools-2.js |
| needLine | 34060 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34061 | 36 | — | 0490-tools-2.js |
| openAppCard | 34097 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34116 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34121 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34129 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34141 | 8 | — | 0500-lists.js |
| openLists | 34149 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34159 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34226 | 2 | — | 0510-result-actions.js |
| copyActs | 34228 | 1 | — | 0510-result-actions.js |
| valueSheet | 34229 | 6 | — | 0510-result-actions.js |
| resultSheet | 34243 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34256 | 7 | — | 0510-result-actions.js |
| keepResult | 34270 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34444 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34652 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34692 | 1 | — | 0520-settings.js |
| updateChips | 34693 | 14 | — | 0520-settings.js |
| fitBar | 34713 | 8 | — | 0520-settings.js |
| fitEntry | 34735 | 12 | — | 0520-settings.js |
| fieldInSight | 34748 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34758 | 10 | — | 0520-settings.js |
| precisionSheet | 34769 | 14 | — | 0520-settings.js |
| cycle | 34783 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34809 | 5 | — | 0530-about.js |
| shareApp | 34815 | 6 | — | 0530-about.js |
| sendFeedback | 34823 | 9 | — | 0530-about.js |
| openAbout | 34832 | 51 | — | 0530-about.js |
| loadLicenses | 34884 | 10 | — | 0530-about.js |
| openLicenses | 34894 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34924 | 1 | — | 0540-pro.js |
| proPrompt | 34930 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34967 | 5 | — | 0540-pro.js |
| openTerms | 34975 | 1 | — | 0540-pro.js |
| cautionLine | 34981 | 4 | — | 0540-pro.js |
| joinSentences | 34986 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34991 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35003 | 1 | — | 0540-pro.js |
| PRO_LINE | 35005 | 24 | — | 0540-pro.js |
| PRO_INFO | 35030 | 32 | — | 0540-pro.js |
| proFeatures | 35066 | 7 | — | 0540-pro.js |
| proIco | 35096 | 6 | — | 0540-pro.js |
| freeFeatures | 35103 | 6 | — | 0540-pro.js |
| openPro | 35109 | 7 | — | 0540-pro.js |
| proStrip | 35120 | 18 | — | 0540-pro.js |
| fillPro | 35138 | 78 | — | 0540-pro.js |
| buyPro | 35216 | 4 | — | 0540-pro.js |
| restorePro | 35220 | 5 | — | 0540-pro.js |
| proChanged | 35226 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35242 | 30 | — | 0550-export.js |
| plainNumber | 35277 | 4 | — | 0550-export.js |
| clearHistImport | 35289 | 4 | histImport | 0550-export.js |
| importHistory | 35293 | 6 | histImport | 0550-export.js |
| csvContext | 35314 | 6 | — | 0550-export.js |
| readContext | 35320 | 13 | — | 0550-export.js |
| mapSnapshot | 35333 | 1 | — | 0550-export.js |
| fitFormOk | 35338 | 1 | — | 0550-export.js |
| histArith | 35339 | 1 | — | 0550-export.js |
| histValueOk | 35340 | 1 | — | 0550-export.js |
| saysExact | 35343 | 1 | — | 0550-export.js |
| keptValueOk | 35344 | 1 | — | 0550-export.js |
| histDec | 35352 | 1 | — | 0550-export.js |
| histKindCell | 35360 | 1 | — | 0550-export.js |
| histValueCell | 35367 | 1 | — | 0550-export.js |
| histSolFits | 35370 | 9 | — | 0550-export.js |
| histValueFits | 35382 | 21 | — | 0550-export.js |
| histToolFromFile | 35407 | 15 | — | 0550-export.js |
| exprForm | 35426 | 1 | — | 0550-export.js |
| histKeyExpr | 35427 | 1 | — | 0550-export.js |
| histFromComma | 35429 | 7 | — | 0550-export.js |
| histFromFile | 35440 | 6 | — | 0550-export.js |
| histExprFromFile | 35449 | 4 | — | 0550-export.js |
| histMinute | 35455 | 1 | — | 0550-export.js |
| histFileSame | 35468 | 23 | — | 0550-export.js |
| histAnswerKey | 35494 | 6 | — | 0550-export.js |
| histSameLine | 35503 | 2 | — | 0550-export.js |
| renumberRead | 35509 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35524 | 6 | — | 0550-export.js |
| parseHistoryFile | 35531 | 92 | — | 0550-export.js |
| histCsvKey | 35648 | 1 | — | 0550-export.js |
| readHistoryFile | 35657 | 85 | histPinned | 0550-export.js |
| historyFileText | 35746 | 1 | — | 0550-export.js |
| exportHistory | 35749 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35780 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35785 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35793 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35803 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35809 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35818 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35836 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35866 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35889 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35896 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35931 | 7 | — | 0570-back-pause.js |
| resetKeys | 35942 | 5 | — | 0570-back-pause.js |
| resetSheet | 35947 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35972 | 12 | — | 0570-back-pause.js |
| undoReady | 35986 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35990 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35992 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35995 | 7 | — | 0570-back-pause.js |
| resetAll | 36002 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36032 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36041 | 23 | — | 0570-back-pause.js |
| defsOf | 36064 | 1 | — | 0570-back-pause.js |
| namesGone | 36066 | 10 | — | 0570-back-pause.js |
| putBackLater | 36079 | 7 | — | 0570-back-pause.js |
| lostSheet | 36088 | 10 | — | 0570-back-pause.js |
| resetUndo | 36098 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36159 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36168 | 4 | — | 0570-back-pause.js |
| plainObj | 36172 | 1 | — | 0570-back-pause.js |
| keptInner | 36174 | 1 | — | 0570-back-pause.js |
| nameOk | 36176 | 1 | — | 0570-back-pause.js |
| textOk | 36177 | 1 | — | 0570-back-pause.js |
| defVarOk | 36178 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36179 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36182 | 2 | — | 0570-back-pause.js |
| backupValue | 36185 | 57 | — | 0570-back-pause.js |
| backupCheck | 36245 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36294 | 4 | — | 0570-back-pause.js |
| utf8Size | 36319 | 10 | — | 0570-back-pause.js |
| megabytes | 36329 | 1 | — | 0570-back-pause.js |
| groupedInt | 36330 | 1 | — | 0570-back-pause.js |
| backupOver | 36332 | 35 | — | 0570-back-pause.js |
| backupData | 36368 | 24 | — | 0570-back-pause.js |
| backupExport | 36392 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36429 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36443 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36461 | 13 | — | 0570-back-pause.js |
| backupArrived | 36475 | 7 | — | 0570-back-pause.js |
| backupSheet | 36483 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36513 | 1 | — | 0570-back-pause.js |
| defineEach | 36515 | 13 | — | 0570-back-pause.js |
| backupApply | 36528 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36579 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36580 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36613 | 3 | — | 0580-boot.js |
| activeSkin | 36616 | 1 | — | 0580-boot.js |
| skinFace | 36618 | 6 | — | 0580-boot.js |
| openSettingAt | 36625 | 8 | — | 0580-boot.js |
| openThemes | 36634 | 5 | — | 0580-boot.js |
| closeSkinTip | 36644 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36645 | 21 | skinTip | 0580-boot.js |
| tellBars | 36669 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36679 | 7 | — | 0580-boot.js |
| addKeyHint | 36687 | 4 | — | 0580-boot.js |
| syncKeyHints | 36691 | 6 | — | 0580-boot.js |
| fitKeyHints | 36699 | 13 | — | 0580-boot.js |
| applyTheme | 36713 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36744 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36768 | 20 | — | 0580-boot.js |
| chooseLanguage | 36791 | 5 | — | 0580-boot.js |
| langAutoLabel | 36797 | 5 | — | 0580-boot.js |
| langAutoNote | 36802 | 1 | — | 0580-boot.js |
| setLanguage | 36803 | 25 | — | 0580-boot.js |
| boot | 36852 | 29 | — | 0580-boot.js |
| startupMark | 36886 | 8 | — | 0580-boot.js |
| startEngine | 36894 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
