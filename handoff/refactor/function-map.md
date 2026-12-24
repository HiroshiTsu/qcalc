# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,991、ページの関数の一番上の関数 1,649、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23031 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30921 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29952 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24418 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5173 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22775 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25856 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27820 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34484 | 208 | settings | 0520-settings.js |
| openPlot | 13662 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31673 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| curveSolidShape | 16585 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25070 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21861 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32732 | 189 | tools | 0480-tools-1.js |
| openWhole | 9000 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19179 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20854 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19945 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16808 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21653 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11369 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29552 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26209 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32474 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16328 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17371 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4648 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16080 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14360 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11537 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1790 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2781 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28054 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1634 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10730 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1797 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2286 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2522 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26381 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8123 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2746 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26509 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29825 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1794 | 49 | 2 | keepLine, releaseKept |
| histSel | 1772 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1799 | 7 | 2 | liveCell, liveCellOff |
| page | 2081 | 7 | 2 | setPage, settingsChanged |
| sugData | 12486 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1774 | 5 | 2 | memAdd, memOp |
| backupTip | 36618 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1772 | 4 | 2 | closeNews, showNews |
| fromBand | 1800 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5139 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5139 | 3 | 2 | commit, commitWork |
| skinTip | 36683 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1772 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1799 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1870 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1798 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5139 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11920 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12486 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35326 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27258 | 4 | 1 | digitsMark |
| histReveal | 1803 | 3 | 1 | revealHistLine |
| pinch | 1930 | 3 | 1 | bindPinch |
| engineName | 34839 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1798 | 2 | 1 | showPreview |
| progEl | 2458 | 2 | 1 | progBand |
| previewTimer | 3424 | 2 | 1 | exprChanged |
| busyTimer | 5139 | 2 | 1 | commitWork |
| flashTimer | 5460 | 2 | 1 | flashRecorded |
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
| commitWork | 5173 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5454 | 1 | — | 0100-giac-1.js |
| keptStale | 5455 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5457 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5461 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5468 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5514 | 19 | — | 0100-giac-1.js |
| releaseKept | 5535 | 31 | kept | 0100-giac-1.js |
| keptCut | 5572 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5623 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5648 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5658 | 16 | — | 0100-giac-1.js |
| definitionMade | 5674 | 24 | — | 0100-giac-1.js |
| setInput | 5698 | 12 | — | 0100-giac-1.js |
| hasAns | 5716 | 1 | — | 0110-giac-2.js |
| ansResolved | 5717 | 14 | — | 0110-giac-2.js |
| ansAgain | 5736 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5760 | 7 | — | 0110-giac-2.js |
| announce | 5792 | 7 | — | 0110-giac-2.js |
| formBoxes | 5825 | 1 | — | 0110-giac-2.js |
| cfRow | 5827 | 1 | — | 0110-giac-2.js |
| cfCol | 5828 | 1 | — | 0110-giac-2.js |
| cfOp | 5829 | 1 | — | 0110-giac-2.js |
| cfBig | 5830 | 1 | — | 0110-giac-2.js |
| cfT | 5831 | 1 | — | 0110-giac-2.js |
| cfLbl | 5832 | 1 | — | 0110-giac-2.js |
| textWidth | 5932 | 1 | — | 0110-giac-2.js |
| cfTeX | 5934 | 1 | — | 0110-giac-2.js |
| renderTeX | 5935 | 4 | — | 0110-giac-2.js |
| scanBox | 5943 | 11 | — | 0110-giac-2.js |
| boxText | 5955 | 5 | — | 0110-giac-2.js |
| asUnknown | 5963 | 5 | — | 0110-giac-2.js |
| formUnknown | 5971 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5973 | 9 | — | 0110-giac-2.js |
| formVar | 5983 | 5 | — | 0110-giac-2.js |
| formValue | 5988 | 10 | — | 0110-giac-2.js |
| eqNames | 5999 | 4 | — | 0110-giac-2.js |
| countEq | 6003 | 1 | — | 0110-giac-2.js |
| formProblems | 6005 | 36 | — | 0110-giac-2.js |
| formMissing | 6042 | 9 | — | 0110-giac-2.js |
| openForm | 6052 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6175 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6237 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6261 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6311 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6315 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6350 | 7 | — | 0110-giac-2.js |
| showCellPos | 6357 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6362 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6390 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6400 | 1 | — | 0110-giac-2.js |
| buildEquations | 6401 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6435 | 2 | — | 0110-giac-2.js |
| removeEquation | 6437 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6448 | 6 | — | 0110-giac-2.js |
| eqSide | 6455 | 5 | — | 0110-giac-2.js |
| solveExpr | 6460 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6474 | 4 | — | 0110-giac-2.js |
| closeForm | 6478 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6490 | 4 | — | 0110-giac-2.js |
| focusBox | 6497 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6506 | 11 | — | 0110-giac-2.js |
| formEnter | 6520 | 17 | — | 0110-giac-2.js |
| formChanged | 6537 | 68 | — | 0110-giac-2.js |
| revealResult | 6609 | 14 | — | 0110-giac-2.js |
| formInsert | 6624 | 17 | — | 0110-giac-2.js |
| formCalculate | 6641 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6674 | 8 | — | 0110-giac-2.js |
| formRestore | 6682 | 8 | — | 0110-giac-2.js |
| formRemember | 6691 | 19 | — | 0110-giac-2.js |
| keepDraft | 6713 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6718 | 5 | — | 0110-giac-2.js |
| formStep | 6724 | 14 | — | 0110-giac-2.js |
| formClear | 6738 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6749 | 23 | — | 0110-giac-2.js |
| matrixCells | 6773 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6783 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6796 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6813 | 11 | — | 0110-giac-2.js |
| pasteValue | 6826 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6834 | 10 | — | 0110-giac-2.js |
| pastedValues | 6845 | 12 | — | 0110-giac-2.js |
| pasteText | 6859 | 6 | — | 0110-giac-2.js |
| clipApi | 6868 | 1 | — | 0110-giac-2.js |
| clipShow | 6871 | 4 | — | 0110-giac-2.js |
| clipLook | 6875 | 8 | — | 0110-giac-2.js |
| clipPaste | 6883 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6896 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6963 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6972 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7001 | 27 | — | 0110-giac-2.js |
| parseBlock | 7028 | 17 | — | 0110-giac-2.js |
| formPaste | 7045 | 42 | — | 0110-giac-2.js |
| splitTop | 7089 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7100 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7143 | 9 | — | 0110-giac-2.js |
| hasX | 7158 | 1 | — | 0110-giac-2.js |
| r6 | 7159 | 1 | — | 0110-giac-2.js |
| eqVars | 7160 | 4 | — | 0110-giac-2.js |
| formGraphable | 7164 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7184 | 12 | — | 0110-giac-2.js |
| around | 7196 | 1 | — | 0110-giac-2.js |
| pairText | 7197 | 1 | — | 0110-giac-2.js |
| formGraph | 7198 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7282 | 11 | — | 0120-giac-3.js |
| plotSystem | 7294 | 15 | — | 0120-giac-3.js |
| matrixRows | 7320 | 15 | — | 0120-giac-3.js |
| graphRoute | 7335 | 39 | — | 0120-giac-3.js |
| graphOf | 7374 | 23 | — | 0120-giac-3.js |
| graphLabel | 7398 | 2 | — | 0120-giac-3.js |
| plottable | 7405 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7414 | 1 | — | 0120-giac-3.js |
| beforeClose | 7416 | 4 | — | 0120-giac-3.js |
| selectBox | 7422 | 17 | — | 0120-giac-3.js |
| firstPart | 7441 | 1 | — | 0120-giac-3.js |
| referenceParts | 7455 | 1 | — | 0120-giac-3.js |
| referenceText | 7456 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7457 | 1 | — | 0120-giac-3.js |
| lineRefs | 7459 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7460 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7487 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7494 | 20 | — | 0120-giac-3.js |
| putAns | 7518 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7529 | 1 | — | 0120-giac-3.js |
| isOwnName | 7540 | 1 | — | 0120-giac-3.js |
| ansApart | 7541 | 1 | — | 0120-giac-3.js |
| ansFixed | 7542 | 12 | — | 0120-giac-3.js |
| ansNot | 7554 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7568 | 1 | — | 0120-giac-3.js |
| hasConstant | 7599 | 4 | — | 0120-giac-3.js |
| rowValue | 7604 | 9 | — | 0120-giac-3.js |
| insertText | 7616 | 1 | — | 0120-giac-3.js |
| wrapValue | 7617 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7620 | 7 | — | 0120-giac-3.js |
| roundHowText | 7628 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7634 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7640 | 1 | — | 0120-giac-3.js |
| sureZeros | 7645 | 5 | — | 0120-giac-3.js |
| farFrom | 7651 | 8 | — | 0120-giac-3.js |
| halfUlp | 7660 | 1 | — | 0120-giac-3.js |
| keptValue | 7668 | 8 | — | 0120-giac-3.js |
| applyUnc | 7678 | 1 | — | 0120-giac-3.js |
| settlePM | 7683 | 1 | — | 0120-giac-3.js |
| settleUnc | 7688 | 22 | — | 0120-giac-3.js |
| pmRight | 7727 | 1 | — | 0120-giac-3.js |
| lossKind | 7728 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7743 | 1 | — | 0120-giac-3.js |
| lossFound | 7747 | 18 | — | 0120-giac-3.js |
| settleLoss | 7767 | 35 | — | 0120-giac-3.js |
| lossPreview | 7804 | 6 | — | 0120-giac-3.js |
| decParts | 7812 | 1 | — | 0120-giac-3.js |
| sigDigits | 7814 | 1 | — | 0120-giac-3.js |
| roundSig | 7816 | 1 | — | 0120-giac-3.js |
| decAgree | 7818 | 1 | — | 0120-giac-3.js |
| curPrecision | 7820 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7824 | 1 | — | 0120-giac-3.js |
| ansBack | 7840 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7858 | 1 | — | 0120-giac-3.js |
| bigGet | 7864 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7867 | 1 | — | 0120-giac-3.js |
| bigTried | 7868 | 1 | — | 0120-giac-3.js |
| hpGet | 7869 | 1 | — | 0120-giac-3.js |
| selUnc | 7873 | 5 | — | 0120-giac-3.js |
| lineUsable | 7879 | 1 | — | 0120-giac-3.js |
| refApprox | 7881 | 6 | — | 0120-giac-3.js |
| refineRefs | 7891 | 36 | — | 0120-giac-3.js |
| askExact | 7933 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7941 | 10 | — | 0120-giac-3.js |
| knowSure | 7953 | 26 | — | 0120-giac-3.js |
| sureRefs | 7980 | 1 | — | 0120-giac-3.js |
| lineAgain | 7986 | 1 | — | 0120-giac-3.js |
| ungrouped | 7987 | 1 | — | 0120-giac-3.js |
| bigExact | 7988 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8029 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8041 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8047 | 4 | — | 0120-giac-3.js |
| insertResult | 8052 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8090 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8099 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8101 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8107 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8108 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8116 | 1 | — | 0120-giac-3.js |
| renderHistory | 8124 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8163 | 4 | — | 0120-giac-3.js |
| drawOlder | 8167 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8182 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8186 | 12 | — | 0120-giac-3.js |
| historyItem | 8199 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8262 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8288 | 16 | — | 0120-giac-3.js |
| oneItems | 8310 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8311 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8312 | 11 | — | 0120-giac-3.js |
| oneLines | 8323 | 14 | — | 0120-giac-3.js |
| edgeFade | 8339 | 6 | — | 0120-giac-3.js |
| fadeSel | 8349 | 1 | — | 0120-giac-3.js |
| fadesIn | 8350 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8363 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8372 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8402 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8453 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8454 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8462 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8497 | 1 | — | 0120-giac-3.js |
| historyMenu | 8498 | 93 | — | 0120-giac-3.js |
| functionOfX | 8594 | 8 | — | 0120-giac-3.js |
| outerParens | 8603 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8622 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8681 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8691 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8701 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8714 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8718 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8730 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8732 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8745 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8748 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8768 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8774 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8775 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8782 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8812 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8813 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8817 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8835 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8953 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9000 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9186 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9248 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9280 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9301 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10415 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10429 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10432 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10438 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10439 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10456 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10460 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10461 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10473 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10483 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10545 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10585 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10714 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10756 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10763 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10764 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10776 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10777 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10778 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10779 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10785 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10811 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10819 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10885 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10927 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10936 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10945 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10954 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10964 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10978 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10994 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10999 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11011 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11012 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11014 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11017 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11023 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11036 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11037 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11039 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11046 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11064 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11075 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11080 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11094 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11110 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11124 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11125 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11174 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11176 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11219 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11237 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11245 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11266 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11267 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11280 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11296 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11330 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11344 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11351 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11352 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11364 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11369 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11529 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11539 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11557 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11566 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11587 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11593 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11614 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11620 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11630 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11645 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11677 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11682 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11721 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11751 | 4 | — | 0150-a-line-of-the.js |
| layers | 11755 | 17 | — | 0150-a-line-of-the.js |
| panel | 11774 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11819 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11892 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11900 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11921 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11926 | 14 | — | 0160-examples.js |
| runStarter | 11940 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11950 | 1 | — | 0160-examples.js |
| useExample | 12092 | 5 | — | 0160-examples.js |
| openExamples | 12097 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12131 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12171 | 7 | — | 0170-catalogs.js |
| catName | 12215 | 1 | — | 0170-catalogs.js |
| openCatalog | 12334 | 73 | — | 0170-catalogs.js |
| localName | 12412 | 6 | — | 0170-catalogs.js |
| catalogRow | 12418 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12459 | 11 | — | 0170-catalogs.js |
| useItem | 12470 | 5 | — | 0170-catalogs.js |
| unitText | 12512 | 5 | — | 0170-catalogs.js |
| loadSugData | 12517 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12524 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12552 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12568 | 15 | — | 0170-catalogs.js |
| unitsIn | 12585 | 14 | — | 0170-catalogs.js |
| unitNote | 12599 | 1 | — | 0170-catalogs.js |
| conversionChips | 12634 | 13 | — | 0170-catalogs.js |
| nameChips | 12649 | 40 | — | 0170-catalogs.js |
| unitCategory | 12690 | 4 | — | 0170-catalogs.js |
| showSuggest | 12694 | 11 | — | 0170-catalogs.js |
| applySuggest | 12706 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12727 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12769 | 62 | — | 0170-catalogs.js |
| argContext | 12837 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12855 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12891 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12919 | 1 | — | 0180-plot.js |
| topParts | 12921 | 12 | — | 0180-plot.js |
| topEquals | 12934 | 9 | — | 0180-plot.js |
| polarText | 12944 | 1 | — | 0180-plot.js |
| lineItems | 12946 | 28 | — | 0180-plot.js |
| equal2dKey | 12978 | 1 | — | 0180-plot.js |
| equal2dFor | 12979 | 9 | — | 0180-plot.js |
| plotItems | 12988 | 7 | — | 0180-plot.js |
| itemDefines | 12998 | 1 | — | 0180-plot.js |
| boxKind | 13013 | 1 | — | 0180-plot.js |
| tRange | 13015 | 1 | — | 0180-plot.js |
| sampleCurve | 13017 | 27 | — | 0180-plot.js |
| marchCells | 13046 | 48 | — | 0180-plot.js |
| gridAxis | 13094 | 1 | — | 0180-plot.js |
| computeImplicit | 13096 | 50 | — | 0180-plot.js |
| implicitWindow | 13147 | 8 | — | 0180-plot.js |
| shownExpr | 13158 | 1 | — | 0180-plot.js |
| setItems | 13159 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13199 | 1 | — | 0190-sliders.js |
| sliderLetters | 13201 | 10 | — | 0190-sliders.js |
| withSliders | 13212 | 4 | — | 0190-sliders.js |
| sliderOf | 13219 | 9 | — | 0190-sliders.js |
| sliderSet | 13228 | 5 | — | 0190-sliders.js |
| sliderValues | 13233 | 5 | — | 0190-sliders.js |
| sliderShown | 13238 | 1 | — | 0190-sliders.js |
| sliderBox | 13241 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13369 | 22 | — | 0190-sliders.js |
| sliderGif | 13393 | 39 | — | 0190-sliders.js |
| frameWithBand | 13433 | 12 | — | 0190-sliders.js |
| closedCurve | 13447 | 6 | — | 0190-sliders.js |
| selfCrossings | 13459 | 35 | — | 0190-sliders.js |
| crossesItself | 13494 | 38 | — | 0190-sliders.js |
| overlapShare | 13535 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13571 | 1 | — | 0190-sliders.js |
| curveValue | 13572 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13588 | 23 | — | 0190-sliders.js |
| computeCurves | 13611 | 12 | — | 0190-sliders.js |
| curvesBox | 13624 | 8 | — | 0190-sliders.js |
| drawCurves | 13632 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13652 | 10 | — | 0190-sliders.js |
| openPlot | 13662 | 207 | — | 0190-sliders.js |
| openPlotWith | 13877 | 30 | — | 0190-sliders.js |
| askEngine | 13912 | 4 | — | 0190-sliders.js |
| askNumber | 13921 | 4 | — | 0190-sliders.js |
| askText | 13927 | 1 | — | 0190-sliders.js |
| withoutC | 13931 | 8 | — | 0190-sliders.js |
| applyPending | 13940 | 45 | — | 0190-sliders.js |
| compute | 13985 | 98 | — | 0190-sliders.js |
| autoView | 14083 | 50 | — | 0190-sliders.js |
| ctlRoom | 14134 | 4 | — | 0190-sliders.js |
| withoutRoom | 14139 | 5 | — | 0190-sliders.js |
| gifRoom | 14145 | 5 | — | 0190-sliders.js |
| niceStep | 14150 | 6 | — | 0190-sliders.js |
| fmt | 14157 | 7 | — | 0190-sliders.js |
| gridValues | 14166 | 8 | — | 0190-sliders.js |
| viewOk | 14175 | 4 | — | 0190-sliders.js |
| draw | 14179 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14290 | 27 | — | 0190-sliders.js |
| shortValue | 14319 | 10 | — | 0190-sliders.js |
| zoom | 14329 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14360 | 134 | — | 0190-sliders.js |
| showPoint | 14494 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14520 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14568 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14569 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14574 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14590 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14594 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14595 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14610 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14639 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14649 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14670 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14722 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14726 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14727 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14729 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14733 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14744 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14755 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14765 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14791 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14807 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14828 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14835 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14842 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14861 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14879 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14881 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14894 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14921 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14923 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14928 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14941 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14949 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14951 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14971 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14994 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15000 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15007 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15026 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15057 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15069 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15082 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15084 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15089 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15095 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15096 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15098 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15099 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15106 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15117 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15145 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15213 | 62 | — | 0230-area.js |
| syncAreaBox | 15276 | 8 | — | 0230-area.js |
| setAreaOpen | 15286 | 11 | — | 0230-area.js |
| revToggled | 15299 | 11 | — | 0230-area.js |
| revFailed | 15318 | 6 | — | 0230-area.js |
| revLit | 15324 | 1 | — | 0230-area.js |
| revTo3d | 15325 | 25 | — | 0230-area.js |
| revHint | 15352 | 13 | — | 0230-area.js |
| revReady | 15367 | 7 | — | 0230-area.js |
| buildShapes | 15378 | 27 | — | 0230-area.js |
| buildShapes2d | 15405 | 1 | — | 0230-area.js |
| drawShape2d | 15408 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15420 | 23 | — | 0230-area.js |
| areaG | 15443 | 1 | — | 0230-area.js |
| areaTyped | 15447 | 1 | — | 0230-area.js |
| areaPairChanged | 15448 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15520 | 16 | — | 0230-area.js |
| findCrossings | 15540 | 35 | — | 0230-area.js |
| crossingsOver | 15578 | 12 | — | 0230-area.js |
| niceNumber | 15592 | 14 | — | 0230-area.js |
| short | 15606 | 1 | — | 0230-area.js |
| splitRoots | 15608 | 8 | — | 0230-area.js |
| computeArea | 15619 | 11 | — | 0230-area.js |
| areaNotDrawn | 15631 | 10 | — | 0230-area.js |
| areaKey | 15642 | 4 | — | 0230-area.js |
| showAreaMode | 15646 | 7 | — | 0230-area.js |
| setAreaMode | 15653 | 11 | — | 0230-area.js |
| revealArea | 15665 | 9 | — | 0230-area.js |
| computeAreaOnly | 15675 | 75 | — | 0230-area.js |
| seriesY | 15752 | 11 | — | 0230-area.js |
| drawArea | 15763 | 88 | — | 0230-area.js |
| fmtK | 15852 | 5 | — | 0230-area.js |
| revState | 15858 | 4 | — | 0230-area.js |
| revUndoable | 15862 | 12 | — | 0230-area.js |
| revRestore | 15874 | 7 | — | 0230-area.js |
| revOpen | 15882 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15901 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15902 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15904 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15909 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15921 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15924 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15939 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15973 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15980 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15988 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16009 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16019 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16023 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16078 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16080 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16218 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16245 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16328 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16474 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16506 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16519 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16535 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16536 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16538 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16550 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16563 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16570 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16574 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16585 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16791 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16808 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16973 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16991 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16994 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17018 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17038 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17045 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17070 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17083 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17149 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17262 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17297 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17310 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17340 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17362 | 1 | — | 0260-volume.js |
| shapeTo3d | 17364 | 7 | — | 0260-volume.js |
| buildVolume3d | 17371 | 143 | — | 0260-volume.js |
| volumeAuto | 17516 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17528 | 6 | — | 0260-volume.js |
| drawSphere | 17536 | 26 | — | 0260-volume.js |
| clearVolume | 17563 | 8 | — | 0260-volume.js |
| setVolumeShade | 17573 | 15 | — | 0260-volume.js |
| solidNow | 17596 | 7 | — | 0260-volume.js |
| showSolidValues | 17603 | 17 | — | 0260-volume.js |
| solidRefresh | 17621 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17626 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17633 | 30 | — | 0260-volume.js |
| volumeSetup | 17664 | 10 | — | 0260-volume.js |
| realRegion | 17684 | 10 | — | 0260-volume.js |
| findRealRegion | 17694 | 58 | — | 0260-volume.js |
| signChanges | 17753 | 9 | — | 0260-volume.js |
| polar | 17762 | 1 | — | 0260-volume.js |
| regionExpr | 17765 | 6 | — | 0260-volume.js |
| regionNumeric | 17773 | 10 | — | 0260-volume.js |
| regionDigits | 17784 | 1 | — | 0260-volume.js |
| regionExact | 17790 | 1 | — | 0260-volume.js |
| regionIntegral | 17793 | 9 | — | 0260-volume.js |
| aboutValue | 17803 | 1 | — | 0260-volume.js |
| computeVolume | 17806 | 32 | — | 0260-volume.js |
| encOffer | 17841 | 9 | — | 0260-volume.js |
| computeSurface | 17852 | 64 | — | 0260-volume.js |
| encD | 17939 | 1 | — | 0260-volume.js |
| encGrid | 17941 | 5 | — | 0260-volume.js |
| encParts | 17947 | 22 | — | 0260-volume.js |
| encEdge | 17971 | 14 | — | 0260-volume.js |
| nearSimples | 17986 | 12 | — | 0260-volume.js |
| nearSimple | 17998 | 1 | — | 0260-volume.js |
| shiftSq | 18000 | 1 | — | 0260-volume.js |
| encValues | 18002 | 1 | — | 0260-volume.js |
| encRound | 18004 | 39 | — | 0260-volume.js |
| encRect | 18045 | 33 | — | 0260-volume.js |
| encSum | 18080 | 28 | — | 0260-volume.js |
| encNumeric | 18110 | 6 | — | 0260-volume.js |
| encText | 18117 | 12 | — | 0260-volume.js |
| encExpr | 18131 | 13 | — | 0260-volume.js |
| encIntegral | 18146 | 20 | — | 0260-volume.js |
| encRegion | 18169 | 34 | — | 0260-volume.js |
| computeEnclosed | 18204 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18294 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18295 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18308 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18320 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18341 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18343 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18443 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18516 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18533 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18533 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18535 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18542 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18557 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18565 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18571 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18605 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18615 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18627 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18711 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18717 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18726 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18798 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18800 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18809 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18834 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18865 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18931 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18951 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18964 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18975 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18976 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18982 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19032 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19033 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19039 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19063 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19072 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19103 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19110 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19113 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19120 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19138 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19142 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19166 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19173 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19178 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19179 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19363 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19376 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19426 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19434 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19450 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19484 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19502 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19503 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19510 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19516 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19528 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19533 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19548 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19567 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19588 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19638 | 10 | — | 0290-3d-plot-1.js |
| labText | 19649 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19652 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19653 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19664 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19679 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19684 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19703 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19718 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19747 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19749 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19751 | 1 | — | 0290-3d-plot-1.js |
| digits | 19753 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19763 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19767 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19774 | 29 | — | 0290-3d-plot-1.js |
| digText | 19804 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19813 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19815 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19817 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19821 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19833 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19913 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19922 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19938 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19945 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20118 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20145 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20174 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20195 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20207 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20220 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20233 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20291 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20294 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20323 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20401 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20432 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20473 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20518 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20525 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20531 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20540 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20545 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20551 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20552 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20553 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20557 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20558 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20559 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20567 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20619 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20643 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20700 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20730 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20761 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20785 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20792 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20847 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20854 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21065 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21084 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21127 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21130 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21131 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21133 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21137 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21143 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21258 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21307 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21327 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21462 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21475 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21532 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21653 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21818 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21861 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22061 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22082 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22084 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22095 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22114 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22145 | 1 | — | 0310-3d-plot-3.js |
| pp | 22147 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22150 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22157 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22167 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22174 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22212 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22252 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22260 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22267 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22297 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22299 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22306 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22323 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22337 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22412 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22527 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22597 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22626 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22679 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22704 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22763 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22775 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23027 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23031 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23814 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23827 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23848 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23879 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24099 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24100 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24102 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24111 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24112 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24114 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24117 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24118 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24124 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24135 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24136 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24149 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24182 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24196 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24216 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24239 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24263 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24284 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24299 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24319 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24345 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24355 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24379 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24392 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24418 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24955 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24961 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24963 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24982 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25040 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25044 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25050 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25058 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25070 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25276 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25279 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25282 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25283 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25284 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25310 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25317 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25329 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25338 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25358 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25381 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25387 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25391 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25410 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25448 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25492 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25526 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25528 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25529 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25535 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25537 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25549 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25562 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25574 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25585 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25604 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25617 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25639 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25646 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25658 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25663 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25708 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25736 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25751 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25788 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25856 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26076 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26101 | 14 | — | 0380-user-definitions.js |
| noteNames | 26116 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26135 | 8 | — | 0380-user-definitions.js |
| noArgument | 26144 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26145 | 27 | — | 0380-user-definitions.js |
| renameDef | 26176 | 9 | — | 0380-user-definitions.js |
| defsNow | 26186 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26192 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26208 | 1 | — | 0380-user-definitions.js |
| openDefs | 26209 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26355 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26363 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26382 | 9 | — | 0390-exchange-rates.js |
| openRates | 26391 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26425 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26435 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26436 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26445 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26456 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26466 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26510 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26531 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26543 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26556 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26569 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26570 | 28 | — | 0400-history-search-selection.js |
| selKey | 26603 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26604 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26628 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26653 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26661 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26690 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26698 | 12 | — | 0400-history-search-selection.js |
| selMore | 26710 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26783 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26788 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26800 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26801 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26817 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26826 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26851 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26876 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26890 | 7 | — | 0410-memory-keys.js |
| showMemory | 26897 | 10 | — | 0410-memory-keys.js |
| memOp | 26913 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26930 | 3 | — | 0410-memory-keys.js |
| memAdd | 26933 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26992 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26997 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27014 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27024 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27030 | 5 | — | 0420-what-is-new.js |
| closeNews | 27037 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27038 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27089 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27112 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27113 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27116 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27127 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27129 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27158 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27168 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27173 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27182 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27232 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27234 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27250 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27259 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27268 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27286 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27308 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27326 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27335 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27352 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27355 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27361 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27370 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27380 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27391 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27415 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27436 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27437 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27451 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27457 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27463 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27478 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27582 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27589 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27617 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27623 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27632 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27639 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27646 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27648 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27654 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27659 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27664 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27665 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27666 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27675 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27680 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27691 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27698 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27722 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27725 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27742 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27773 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27780 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27783 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27786 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27790 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27801 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27820 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28039 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28057 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28059 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28067 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28070 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28079 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28086 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28093 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28121 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28122 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28126 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28138 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28152 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28214 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28247 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28335 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28348 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28381 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28445 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28447 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28485 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28492 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28494 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28495 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28497 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28497 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28499 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28501 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28504 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28508 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28508 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28510 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28511 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28512 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28514 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28516 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28529 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28533 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28534 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28538 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28597 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28607 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28617 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28715 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28789 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28838 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28912 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28952 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28958 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29016 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29023 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29025 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29045 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29046 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29047 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29049 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29052 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29053 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29099 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29114 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29118 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29124 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29130 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29176 | 1 | — | 0450-conversion.js |
| fuelFrom | 29177 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29180 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29199 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29201 | 5 | — | 0460-statistics-1.js |
| statNum | 29207 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29222 | 5 | — | 0460-statistics-1.js |
| statVal | 29231 | 4 | — | 0460-statistics-1.js |
| statPlain | 29243 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29254 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29266 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29278 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29291 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29298 | 4 | — | 0460-statistics-1.js |
| statMedian | 29308 | 1 | — | 0460-statistics-1.js |
| statSum | 29312 | 5 | — | 0460-statistics-1.js |
| statOne | 29318 | 17 | — | 0460-statistics-1.js |
| allSame | 29338 | 1 | — | 0460-statistics-1.js |
| statLine | 29341 | 17 | — | 0460-statistics-1.js |
| statR2 | 29360 | 10 | — | 0460-statistics-1.js |
| statModels | 29371 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29488 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29501 | 21 | — | 0460-statistics-1.js |
| slipKey | 29550 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29552 | 155 | — | 0460-statistics-1.js |
| importDecode | 29722 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29739 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29760 | 7 | — | 0460-statistics-1.js |
| importParse | 29768 | 33 | — | 0460-statistics-1.js |
| importFailText | 29801 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29812 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29827 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29902 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29926 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29932 | 2 | — | 0460-statistics-1.js |
| noteWord | 29936 | 1 | — | 0460-statistics-1.js |
| noteUses | 29938 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29952 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30626 | 9 | — | 0460-statistics-1.js |
| DISTS | 30636 | 7 | — | 0460-statistics-1.js |
| distCheck | 30645 | 7 | — | 0460-statistics-1.js |
| distPdf | 30653 | 14 | — | 0460-statistics-1.js |
| distMoments | 30688 | 7 | — | 0470-statistics-2.js |
| distRange | 30695 | 8 | — | 0470-statistics-2.js |
| distExpr | 30709 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30726 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30769 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30797 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30813 | 8 | — | 0470-statistics-2.js |
| tickNum | 30821 | 1 | — | 0470-statistics-2.js |
| binStep | 30825 | 10 | — | 0470-statistics-2.js |
| statPoly | 30836 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30857 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30859 | 1 | — | 0470-statistics-2.js |
| statsNow | 30865 | 1 | — | 0470-statistics-2.js |
| statsWith | 30872 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30884 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30907 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30921 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31659 | 5 | — | 0470-statistics-2.js |
| convertPane | 31666 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31673 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32085 | 1 | — | 0480-tools-1.js |
| toolMatches | 32086 | 6 | — | 0480-tools-1.js |
| toolTexts | 32097 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32110 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32119 | 4 | — | 0480-tools-1.js |
| toolMoment | 32128 | 1 | — | 0480-tools-1.js |
| toolCopy | 32129 | 1 | — | 0480-tools-1.js |
| toolKeep | 32130 | 1 | — | 0480-tools-1.js |
| toolMemo | 32132 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32133 | 1 | — | 0480-tools-1.js |
| itApi | 32134 | 8 | — | 0480-tools-1.js |
| loadCAD | 32143 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32149 | 4 | — | 0480-tools-1.js |
| cadApi | 32153 | 12 | — | 0480-tools-1.js |
| openCAD | 32165 | 4 | — | 0480-tools-1.js |
| pickCad | 32171 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32196 | 8 | — | 0480-tools-1.js |
| cadArrived | 32204 | 26 | — | 0480-tools-1.js |
| loadAR | 32231 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32234 | 4 | — | 0480-tools-1.js |
| arApi | 32240 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32247 | 3 | — | 0480-tools-1.js |
| loadTech | 32253 | 4 | — | 0480-tools-1.js |
| jsonOf | 32257 | 1 | — | 0480-tools-1.js |
| techApi | 32258 | 23 | — | 0480-tools-1.js |
| openTech | 32281 | 3 | — | 0480-tools-1.js |
| addToolLine | 32286 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32300 | 1 | — | 0480-tools-1.js |
| itKindOf | 32305 | 15 | — | 0480-tools-1.js |
| itWork | 32320 | 4 | — | 0480-tools-1.js |
| itPreview | 32325 | 8 | — | 0480-tools-1.js |
| itCommit | 32334 | 8 | — | 0480-tools-1.js |
| updateItBand | 32345 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32361 | 3 | — | 0480-tools-1.js |
| useTool | 32364 | 11 | — | 0480-tools-1.js |
| toolRow | 32375 | 5 | — | 0480-tools-1.js |
| openTools | 32380 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32446 | 2 | — | 0480-tools-1.js |
| PV | 32449 | 23 | — | 0480-tools-1.js |
| PHYS | 32474 | 144 | — | 0480-tools-1.js |
| sigDigits | 32619 | 8 | — | 0480-tools-1.js |
| sigRound | 32629 | 13 | — | 0480-tools-1.js |
| unitShow | 32643 | 1 | — | 0480-tools-1.js |
| supNum | 32644 | 1 | — | 0480-tools-1.js |
| unitDim | 32647 | 8 | — | 0480-tools-1.js |
| ownPut | 32657 | 7 | — | 0480-tools-1.js |
| closedExpr | 32667 | 1 | — | 0480-tools-1.js |
| physValue | 32668 | 15 | — | 0480-tools-1.js |
| physParse | 32684 | 6 | — | 0480-tools-1.js |
| physSolve | 32691 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32732 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32929 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32930 | 1 | — | 0480-tools-1.js |
| prRng | 32933 | 5 | — | 0480-tools-1.js |
| prGcd | 32938 | 1 | — | 0480-tools-1.js |
| prQ | 32939 | 1 | — | 0480-tools-1.js |
| prQtext | 32940 | 1 | — | 0480-tools-1.js |
| prPoly | 32943 | 9 | — | 0480-tools-1.js |
| prMake | 32953 | 75 | — | 0480-tools-1.js |
| prSteps | 33029 | 1 | — | 0480-tools-1.js |
| prAsk | 33030 | 6 | — | 0480-tools-1.js |
| prAnswer | 33037 | 8 | — | 0480-tools-1.js |
| prParts | 33046 | 7 | — | 0480-tools-1.js |
| prJudge | 33054 | 23 | — | 0480-tools-1.js |
| prHint | 33078 | 11 | — | 0480-tools-1.js |
| prRedo | 33089 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33090 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33091 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33095 | 2 | — | 0480-tools-1.js |
| prIsIT | 33097 | 1 | — | 0480-tools-1.js |
| prSub | 33098 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33099 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33100 | 76 | — | 0480-tools-1.js |
| prAskIT | 33176 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33202 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33214 | 18 | — | 0480-tools-1.js |
| prHintIT | 33233 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33261 | 32 | — | 0480-tools-1.js |
| itGoName | 33409 | 6 | — | 0490-tools-2.js |
| itGo | 33415 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33420 | 23 | — | 0490-tools-2.js |
| openITIndex | 33443 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33457 | 13 | — | 0490-tools-2.js |
| prPrint | 33470 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33480 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33590 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33674 | 1 | — | 0490-tools-2.js |
| cardOf | 33683 | 1 | — | 0490-tools-2.js |
| levelName | 33684 | 1 | — | 0490-tools-2.js |
| openLearn | 33685 | 30 | — | 0490-tools-2.js |
| cardGraph | 33716 | 34 | — | 0490-tools-2.js |
| cardExample | 33754 | 18 | — | 0490-tools-2.js |
| cardSection | 33772 | 1 | — | 0490-tools-2.js |
| symLearned | 33789 | 1 | — | 0490-tools-2.js |
| symDictInto | 33790 | 26 | — | 0490-tools-2.js |
| symExample | 33820 | 7 | — | 0490-tools-2.js |
| symSlider | 33828 | 25 | — | 0490-tools-2.js |
| openSymCard | 33854 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33881 | 33 | — | 0490-tools-2.js |
| openCard | 33915 | 34 | — | 0490-tools-2.js |
| autoArgs | 33950 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33960 | 27 | — | 0490-tools-2.js |
| keyWhere | 33991 | 8 | — | 0490-tools-2.js |
| howShown | 33999 | 1 | — | 0490-tools-2.js |
| howGo | 34000 | 1 | — | 0490-tools-2.js |
| howRow | 34001 | 9 | — | 0490-tools-2.js |
| cardForLine | 34011 | 24 | — | 0490-tools-2.js |
| cardKeys | 34036 | 1 | — | 0490-tools-2.js |
| cardHow | 34041 | 7 | — | 0490-tools-2.js |
| lsE | 34049 | 1 | — | 0490-tools-2.js |
| lsS | 34050 | 1 | — | 0490-tools-2.js |
| ownText | 34052 | 1 | — | 0490-tools-2.js |
| lessonFill | 34063 | 10 | — | 0490-tools-2.js |
| prHow | 34075 | 1 | — | 0490-tools-2.js |
| unitSheet | 34078 | 10 | — | 0490-tools-2.js |
| newestLine | 34091 | 1 | — | 0490-tools-2.js |
| openToolId | 34092 | 1 | — | 0490-tools-2.js |
| open3dTry | 34093 | 7 | — | 0490-tools-2.js |
| needLine | 34100 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34101 | 36 | — | 0490-tools-2.js |
| openAppCard | 34137 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34156 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34161 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34169 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34181 | 8 | — | 0500-lists.js |
| openLists | 34189 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34199 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34266 | 2 | — | 0510-result-actions.js |
| copyActs | 34268 | 1 | — | 0510-result-actions.js |
| valueSheet | 34269 | 6 | — | 0510-result-actions.js |
| resultSheet | 34283 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34296 | 7 | — | 0510-result-actions.js |
| keepResult | 34310 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34484 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34692 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34732 | 1 | — | 0520-settings.js |
| updateChips | 34733 | 14 | — | 0520-settings.js |
| fitBar | 34753 | 8 | — | 0520-settings.js |
| fitEntry | 34775 | 12 | — | 0520-settings.js |
| fieldInSight | 34788 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34798 | 10 | — | 0520-settings.js |
| precisionSheet | 34809 | 14 | — | 0520-settings.js |
| cycle | 34823 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34849 | 5 | — | 0530-about.js |
| shareApp | 34855 | 6 | — | 0530-about.js |
| sendFeedback | 34863 | 9 | — | 0530-about.js |
| openAbout | 34872 | 51 | — | 0530-about.js |
| loadLicenses | 34924 | 10 | — | 0530-about.js |
| openLicenses | 34934 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34964 | 1 | — | 0540-pro.js |
| proPrompt | 34970 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35007 | 5 | — | 0540-pro.js |
| openTerms | 35015 | 1 | — | 0540-pro.js |
| cautionLine | 35021 | 4 | — | 0540-pro.js |
| joinSentences | 35026 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35031 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35043 | 1 | — | 0540-pro.js |
| PRO_LINE | 35045 | 24 | — | 0540-pro.js |
| PRO_INFO | 35070 | 32 | — | 0540-pro.js |
| proFeatures | 35106 | 7 | — | 0540-pro.js |
| proIco | 35136 | 6 | — | 0540-pro.js |
| freeFeatures | 35143 | 6 | — | 0540-pro.js |
| openPro | 35149 | 7 | — | 0540-pro.js |
| proStrip | 35160 | 18 | — | 0540-pro.js |
| fillPro | 35178 | 78 | — | 0540-pro.js |
| buyPro | 35256 | 4 | — | 0540-pro.js |
| restorePro | 35260 | 5 | — | 0540-pro.js |
| proChanged | 35266 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35282 | 30 | — | 0550-export.js |
| plainNumber | 35317 | 4 | — | 0550-export.js |
| clearHistImport | 35329 | 4 | histImport | 0550-export.js |
| importHistory | 35333 | 6 | histImport | 0550-export.js |
| csvContext | 35354 | 6 | — | 0550-export.js |
| readContext | 35360 | 13 | — | 0550-export.js |
| mapSnapshot | 35373 | 1 | — | 0550-export.js |
| fitFormOk | 35378 | 1 | — | 0550-export.js |
| histArith | 35379 | 1 | — | 0550-export.js |
| histValueOk | 35380 | 1 | — | 0550-export.js |
| saysExact | 35383 | 1 | — | 0550-export.js |
| keptValueOk | 35384 | 1 | — | 0550-export.js |
| histDec | 35392 | 1 | — | 0550-export.js |
| histKindCell | 35400 | 1 | — | 0550-export.js |
| histValueCell | 35407 | 1 | — | 0550-export.js |
| histSolFits | 35410 | 9 | — | 0550-export.js |
| histValueFits | 35422 | 21 | — | 0550-export.js |
| histToolFromFile | 35447 | 15 | — | 0550-export.js |
| exprForm | 35466 | 1 | — | 0550-export.js |
| histKeyExpr | 35467 | 1 | — | 0550-export.js |
| histFromComma | 35469 | 7 | — | 0550-export.js |
| histFromFile | 35480 | 6 | — | 0550-export.js |
| histExprFromFile | 35489 | 4 | — | 0550-export.js |
| histMinute | 35495 | 1 | — | 0550-export.js |
| histFileSame | 35508 | 23 | — | 0550-export.js |
| histAnswerKey | 35534 | 6 | — | 0550-export.js |
| histSameLine | 35543 | 2 | — | 0550-export.js |
| renumberRead | 35549 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35564 | 6 | — | 0550-export.js |
| parseHistoryFile | 35571 | 92 | — | 0550-export.js |
| histCsvKey | 35688 | 1 | — | 0550-export.js |
| readHistoryFile | 35697 | 85 | histPinned | 0550-export.js |
| historyFileText | 35786 | 1 | — | 0550-export.js |
| exportHistory | 35789 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35820 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35825 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35833 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35843 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35849 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35858 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35876 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35906 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35929 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35936 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35971 | 7 | — | 0570-back-pause.js |
| resetKeys | 35982 | 5 | — | 0570-back-pause.js |
| resetSheet | 35987 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36012 | 12 | — | 0570-back-pause.js |
| undoReady | 36026 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36030 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36032 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36035 | 7 | — | 0570-back-pause.js |
| resetAll | 36042 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36072 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36081 | 23 | — | 0570-back-pause.js |
| defsOf | 36104 | 1 | — | 0570-back-pause.js |
| namesGone | 36106 | 10 | — | 0570-back-pause.js |
| putBackLater | 36119 | 7 | — | 0570-back-pause.js |
| lostSheet | 36128 | 10 | — | 0570-back-pause.js |
| resetUndo | 36138 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36199 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36208 | 4 | — | 0570-back-pause.js |
| plainObj | 36212 | 1 | — | 0570-back-pause.js |
| keptInner | 36214 | 1 | — | 0570-back-pause.js |
| nameOk | 36216 | 1 | — | 0570-back-pause.js |
| textOk | 36217 | 1 | — | 0570-back-pause.js |
| defVarOk | 36218 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36219 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36222 | 2 | — | 0570-back-pause.js |
| backupValue | 36225 | 57 | — | 0570-back-pause.js |
| backupCheck | 36285 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36334 | 4 | — | 0570-back-pause.js |
| utf8Size | 36359 | 10 | — | 0570-back-pause.js |
| megabytes | 36369 | 1 | — | 0570-back-pause.js |
| groupedInt | 36370 | 1 | — | 0570-back-pause.js |
| backupOver | 36372 | 35 | — | 0570-back-pause.js |
| backupData | 36408 | 24 | — | 0570-back-pause.js |
| backupExport | 36432 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36469 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36483 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36501 | 13 | — | 0570-back-pause.js |
| backupArrived | 36515 | 7 | — | 0570-back-pause.js |
| backupSheet | 36523 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36553 | 1 | — | 0570-back-pause.js |
| defineEach | 36555 | 13 | — | 0570-back-pause.js |
| backupApply | 36568 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36619 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36620 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36653 | 3 | — | 0580-boot.js |
| activeSkin | 36656 | 1 | — | 0580-boot.js |
| skinFace | 36658 | 6 | — | 0580-boot.js |
| openSettingAt | 36665 | 8 | — | 0580-boot.js |
| openThemes | 36674 | 5 | — | 0580-boot.js |
| closeSkinTip | 36684 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36685 | 21 | skinTip | 0580-boot.js |
| tellBars | 36709 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36719 | 7 | — | 0580-boot.js |
| addKeyHint | 36727 | 4 | — | 0580-boot.js |
| syncKeyHints | 36731 | 6 | — | 0580-boot.js |
| fitKeyHints | 36739 | 13 | — | 0580-boot.js |
| applyTheme | 36753 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36784 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36808 | 20 | — | 0580-boot.js |
| chooseLanguage | 36831 | 5 | — | 0580-boot.js |
| langAutoLabel | 36837 | 5 | — | 0580-boot.js |
| langAutoNote | 36842 | 1 | — | 0580-boot.js |
| setLanguage | 36843 | 25 | — | 0580-boot.js |
| boot | 36892 | 29 | — | 0580-boot.js |
| startupMark | 36926 | 8 | — | 0580-boot.js |
| startEngine | 36934 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
