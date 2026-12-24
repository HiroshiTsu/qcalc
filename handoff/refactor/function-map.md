# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,194、ページの関数の一番上の関数 1,665、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23189 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31093 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30124 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24580 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5193 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22933 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26018 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27992 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34660 | 208 | settings | 0520-settings.js |
| buildConverter | 31849 | 207 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13738 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16658 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25232 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22018 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9061 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 32904 | 187 | tools | 0480-tools-1.js |
| build3d | 19329 | 184 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21011 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20096 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16881 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21810 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11442 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29724 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26371 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32655 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16401 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17444 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4666 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16153 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14433 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11610 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1796 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2794 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28226 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1640 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10800 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1803 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2296 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2532 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26543 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8179 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2759 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26671 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29997 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1800 | 51 | 2 | keepLine, releaseKept |
| histSel | 1778 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1805 | 7 | 2 | liveCell, liveCellOff |
| page | 2087 | 7 | 2 | setPage, settingsChanged |
| sugData | 12561 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1780 | 5 | 2 | memAdd, memOp |
| backupTip | 36822 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1778 | 4 | 2 | closeNews, showNews |
| fromBand | 1806 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5157 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5157 | 3 | 2 | commit, commitWork |
| skinTip | 36887 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1778 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1805 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1876 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1804 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5157 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11995 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12561 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35527 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 81 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3440 | 11 | 1 | startEngine |
| ansNos | 1658 | 10 | 1 | setAnsNos |
| PRO | 1204 | 6 | 1 | proChanged |
| keysFolded | 2340 | 6 | 1 | foldKeys |
| dualKeys | 2296 | 5 | 1 | applyDualKeys |
| histTouching | 1819 | 4 | 1 | histTouchEnd |
| rpnKeys | 2251 | 4 | 1 | buildKeypad |
| digitsSeen | 27430 | 4 | 1 | digitsMark |
| histReveal | 1809 | 3 | 1 | revealHistLine |
| pinch | 1936 | 3 | 1 | bindPinch |
| engineName | 35040 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1804 | 2 | 1 | showPreview |
| progEl | 2468 | 2 | 1 | progBand |
| rpnEl | 2667 | 2 | 1 | rpnPaint |
| previewTimer | 3440 | 2 | 1 | exprChanged |
| busyTimer | 5157 | 2 | 1 | commitWork |
| flashTimer | 5480 | 2 | 1 | flashRecorded |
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
| renderManual | 444 | 32 | — | 0020-helpers.js |
| manualGo | 476 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 576 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 787 | 1 | — | 0040-settings.js |
| clampText | 788 | 1 | — | 0040-settings.js |
| textFactor | 789 | 1 | — | 0040-settings.js |
| textScale | 790 | 1 | — | 0040-settings.js |
| histScale | 791 | 1 | — | 0040-settings.js |
| wrapMode | 799 | 1 | — | 0040-settings.js |
| wrapChars | 800 | 1 | — | 0040-settings.js |
| applyWrap | 801 | 5 | — | 0040-settings.js |
| applyTextSize | 810 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 826 | 5 | refitT | 0040-settings.js |
| setTextFactor | 833 | 8 | — | 0040-settings.js |
| saveSettings | 891 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 911 | 4 | — | 0050-number-format.js |
| localeFormat | 918 | 11 | — | 0050-number-format.js |
| groupLike | 936 | 14 | — | 0050-number-format.js |
| applyNumFmt | 951 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 983 | 14 | — | 0050-number-format.js |
| isDigit | 997 | 1 | — | 0050-number-format.js |
| ungroupDots | 1003 | 5 | — | 0050-number-format.js |
| unApart | 1011 | 1 | — | 0050-number-format.js |
| toInternal | 1012 | 12 | — | 0050-number-format.js |
| basedPoint | 1025 | 1 | — | 0050-number-format.js |
| toDisplay | 1030 | 1 | — | 0050-number-format.js |
| answerDisplay | 1032 | 1 | — | 0050-number-format.js |
| withSigns | 1033 | 7 | — | 0050-number-format.js |
| displayed | 1040 | 8 | — | 0050-number-format.js |
| mathSource | 1065 | 13 | — | 0050-number-format.js |
| commaMath | 1079 | 17 | — | 0050-number-format.js |
| decSign | 1097 | 1 | — | 0050-number-format.js |
| digitSpaces | 1109 | 25 | — | 0050-number-format.js |
| groupedRun | 1137 | 11 | — | 0050-number-format.js |
| barsProblem | 1151 | 5 | — | 0050-number-format.js |
| formatProblem | 1157 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1205 | 8 | — | 0060-pro.js |
| proOffered | 1213 | 1 | — | 0060-pro.js |
| hasPro | 1214 | 1 | — | 0060-pro.js |
| proGate | 1285 | 6 | — | 0060-pro.js |
| maxPrecision | 1291 | 1 | — | 0060-pro.js |
| try3dLeft | 1301 | 4 | — | 0060-pro.js |
| can3d | 1305 | 1 | — | 0060-pro.js |
| may3d | 1307 | 1 | — | 0060-pro.js |
| open3dOk | 1309 | 6 | — | 0060-pro.js |
| startTry3d | 1315 | 6 | — | 0060-pro.js |
| endTry3d | 1322 | 7 | — | 0060-pro.js |
| showTry3d | 1329 | 1 | — | 0060-pro.js |
| trycadLeft | 1334 | 1 | — | 0060-pro.js |
| trycadMark | 1338 | 1 | — | 0060-pro.js |
| trycadWasOn | 1339 | 1 | — | 0060-pro.js |
| cadOk | 1340 | 12 | — | 0060-pro.js |
| endTrycad | 1352 | 6 | — | 0060-pro.js |
| left3d | 1360 | 6 | — | 0060-pro.js |
| reviewApi | 1390 | 4 | — | 0060-pro.js |
| reviewRec | 1394 | 1 | — | 0060-pro.js |
| installTime | 1402 | 6 | — | 0060-pro.js |
| reviewWhy | 1409 | 22 | — | 0060-pro.js |
| reviewMoment | 1432 | 6 | — | 0060-pro.js |
| askReview | 1438 | 6 | — | 0060-pro.js |
| reviewNote | 1444 | 1 | — | 0060-pro.js |
| noteUse | 1450 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1455 | 9 | — | 0060-pro.js |
| reviewDone | 1465 | 7 | — | 0060-pro.js |
| decimalsOnly | 1479 | 1 | — | 0060-pro.js |
| optsFor | 1480 | 4 | — | 0060-pro.js |
| addNotes | 1487 | 4 | — | 0060-pro.js |
| exactBeside | 1494 | 4 | — | 0060-pro.js |
| plainerForms | 1498 | 17 | — | 0060-pro.js |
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
| ansNowIndex | 1722 | 6 | — | 0070-history.js |
| ansNowAt | 1729 | 6 | — | 0070-history.js |
| toAsk | 1750 | 1 | — | 0070-history.js |
| askUses | 1751 | 16 | — | 0070-history.js |
| saveHistoryNow | 1768 | 1 | — | 0070-history.js |
| trimHistory | 1771 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1830 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1836 | 1 | — | 0080-elements-1.js |
| histUser | 1837 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1838 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1864 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1879 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1890 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1912 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1918 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1937 | 1 | — | 0080-elements-1.js |
| pinchApply | 1940 | 9 | — | 0080-elements-1.js |
| freezeLong | 1953 | 9 | — | 0080-elements-1.js |
| thawLong | 1962 | 1 | — | 0080-elements-1.js |
| bindPinch | 1963 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2073 | 1 | — | 0080-elements-1.js |
| makeKey | 2112 | 45 | — | 0080-elements-1.js |
| bindPress | 2160 | 26 | — | 0080-elements-1.js |
| openVarPop | 2189 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2201 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2207 | 1 | — | 0080-elements-1.js |
| symPage | 2211 | 23 | — | 0080-elements-1.js |
| symFields | 2235 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2252 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2298 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2321 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2322 | 12 | — | 0080-elements-1.js |
| foldKeys | 2341 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2357 | 35 | — | 0080-elements-1.js |
| setPage | 2392 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2405 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2418 | 9 | — | 0080-elements-1.js |
| progOn | 2438 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2439 | 4 | — | 0080-elements-1.js |
| progType | 2444 | 7 | — | 0080-elements-1.js |
| progInt | 2452 | 5 | — | 0080-elements-1.js |
| progParts | 2457 | 11 | — | 0080-elements-1.js |
| progBand | 2469 | 10 | progEl | 0080-elements-1.js |
| progSave | 2479 | 1 | — | 0080-elements-1.js |
| rpnClean | 2495 | 10 | — | 0080-elements-1.js |
| rpnItem | 2506 | 8 | — | 0080-elements-1.js |
| rpnLine | 2515 | 1 | — | 0080-elements-1.js |
| rpnFill | 2517 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2524 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2531 | 1 | — | 0080-elements-1.js |
| rpnSave | 2533 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2534 | 1 | — | 0080-elements-1.js |
| rpnKey | 2538 | 7 | — | 0080-elements-1.js |
| rpnArg | 2548 | 14 | — | 0080-elements-1.js |
| rpnWork | 2565 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2575 | 1 | — | 0080-elements-1.js |
| rpnTake | 2576 | 15 | — | 0080-elements-1.js |
| rpnOp | 2591 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2616 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2627 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2638 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2644 | 7 | — | 0080-elements-1.js |
| rpnShown | 2655 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2668 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2697 | 3 | — | 0080-elements-1.js |
| openProgKeys | 2702 | 6 | — | 0080-elements-1.js |
| progRefresh | 2709 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2714 | 37 | — | 0080-elements-1.js |
| offerUndo | 2760 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2765 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2783 | 8 | — | 0080-elements-1.js |
| tgt | 2795 | 1 | — | 0080-elements-1.js |
| targetChanged | 2796 | 1 | — | 0080-elements-1.js |
| boxSelected | 2798 | 1 | — | 0080-elements-1.js |
| insert | 2799 | 32 | — | 0080-elements-1.js |
| naturalKey | 2836 | 17 | — | 0080-elements-1.js |
| naturalMove | 2855 | 11 | — | 0080-elements-1.js |
| mlOn | 2873 | 1 | — | 0080-elements-1.js |
| mlSetup | 2884 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2913 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2915 | 1 | — | 0080-elements-1.js |
| mlFromField | 2918 | 12 | — | 0080-elements-1.js |
| mlChanged | 2931 | 12 | — | 0080-elements-1.js |
| mlWords | 2944 | 5 | — | 0080-elements-1.js |
| mlTeX | 2954 | 15 | — | 0080-elements-1.js |
| mlInsert | 2970 | 11 | — | 0080-elements-1.js |
| mlAction | 2982 | 9 | — | 0080-elements-1.js |
| action | 2991 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3081 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3199 | 14 | — | 0080-elements-1.js |
| autosize | 3213 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3235 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3242 | 15 | — | 0080-elements-1.js |
| revealX | 3257 | 15 | — | 0080-elements-1.js |
| focusExpr | 3272 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3290 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3332 | 1 | — | 0086-key-modes.js |
| kmParen | 3334 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3340 | 5 | — | 0086-key-modes.js |
| kmBuild | 3345 | 12 | — | 0086-key-modes.js |
| kmTitle | 3357 | 1 | — | 0086-key-modes.js |
| kmChoose | 3358 | 5 | — | 0086-key-modes.js |
| kmSet | 3363 | 4 | — | 0086-key-modes.js |
| kmSync | 3368 | 22 | — | 0086-key-modes.js |
| kmLeave | 3391 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3395 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3413 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3424 | 6 | — | 0090-elements-2.js |
| normalizeField | 3430 | 7 | — | 0090-elements-2.js |
| noteField | 3447 | 9 | — | 0090-elements-2.js |
| stepField | 3456 | 13 | — | 0090-elements-2.js |
| syncTyping | 3471 | 1 | — | 0090-elements-2.js |
| exprChanged | 3472 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3493 | 1 | — | 0090-elements-2.js |
| asRead | 3494 | 1 | — | 0090-elements-2.js |
| treeProblem | 3496 | 17 | — | 0090-elements-2.js |
| isOpen | 3514 | 1 | — | 0090-elements-2.js |
| updateMathView | 3518 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3548 | 8 | — | 0090-elements-2.js |
| mathMarks | 3559 | 9 | — | 0090-elements-2.js |
| naturalSource | 3572 | 8 | — | 0090-elements-2.js |
| revealAt | 3580 | 10 | — | 0090-elements-2.js |
| revealIn | 3591 | 5 | — | 0090-elements-2.js |
| inputNotes | 3628 | 75 | — | 0090-elements-2.js |
| withNotes | 3705 | 10 | — | 0090-elements-2.js |
| previewFor | 3717 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3742 | 9 | — | 0090-elements-2.js |
| previewRefs | 3754 | 9 | — | 0090-elements-2.js |
| runPreview | 3763 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3800 | 16 | — | 0090-elements-2.js |
| shownText | 3817 | 6 | — | 0090-elements-2.js |
| displayResult | 3823 | 6 | — | 0090-elements-2.js |
| copyResultText | 3831 | 5 | — | 0090-elements-2.js |
| latexOf | 3839 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3873 | 20 | — | 0090-elements-2.js |
| ungroupText | 3895 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3901 | 4 | — | 0090-elements-2.js |
| resultText | 3905 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3916 | 40 | — | 0090-elements-2.js |
| supText | 3969 | 1 | — | 0090-elements-2.js |
| topApprox | 3971 | 13 | — | 0090-elements-2.js |
| resultLines | 3985 | 7 | — | 0090-elements-2.js |
| hasUnits | 3993 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3999 | 7 | — | 0090-elements-2.js |
| numberNodes | 4009 | 41 | — | 0090-elements-2.js |
| plainInto | 4051 | 14 | — | 0090-elements-2.js |
| groupText | 4071 | 14 | — | 0090-elements-2.js |
| mathWords | 4089 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4153 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4184 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4221 | 7 | — | 0090-elements-2.js |
| showResult | 4228 | 20 | — | 0090-elements-2.js |
| showReply | 4248 | 1 | — | 0090-elements-2.js |
| fitLines | 4251 | 33 | — | 0090-elements-2.js |
| isMathWord | 4287 | 1 | — | 0090-elements-2.js |
| mathResult | 4290 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4430 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4431 | 6 | — | 0090-elements-2.js |
| localMessage | 4437 | 13 | — | 0090-elements-2.js |
| sayable | 4458 | 1 | — | 0090-elements-2.js |
| POLE | 4459 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4460 | 1 | — | 0090-elements-2.js |
| typedCall | 4462 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4466 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4477 | 1 | — | 0100-giac-1.js |
| casKind | 4481 | 4 | — | 0100-giac-1.js |
| lateReply | 4485 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4487 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4498 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4499 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4509 | 7 | — | 0100-giac-1.js |
| casHint | 4517 | 13 | — | 0100-giac-1.js |
| casLoad | 4533 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4537 | 9 | — | 0100-giac-1.js |
| casFailText | 4548 | 1 | — | 0100-giac-1.js |
| casPlain | 4555 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4556 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4561 | 6 | — | 0100-giac-1.js |
| casChecks | 4570 | 1 | — | 0100-giac-1.js |
| casSame | 4571 | 1 | — | 0100-giac-1.js |
| casClose | 4571 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4572 | 1 | — | 0100-giac-1.js |
| casCheck | 4572 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4579 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4609 | 21 | — | 0100-giac-1.js |
| casAngled | 4635 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4641 | 12 | — | 0100-giac-1.js |
| casSigned | 4656 | 9 | — | 0100-giac-1.js |
| casTry | 4666 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4812 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4835 | 64 | — | 0100-giac-1.js |
| whyNone | 4900 | 6 | — | 0100-giac-1.js |
| topArgs | 4907 | 10 | — | 0100-giac-1.js |
| orderNote | 4919 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4922 | 1 | — | 0100-giac-1.js |
| engineForm | 4923 | 1 | — | 0100-giac-1.js |
| exactAgain | 4934 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4945 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4983 | 15 | — | 0100-giac-1.js |
| quantityName | 4998 | 1 | — | 0100-giac-1.js |
| dimText | 5000 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5012 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5017 | 25 | — | 0100-giac-1.js |
| showPreview | 5050 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5062 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5063 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5064 | 36 | — | 0100-giac-1.js |
| inchHint | 5103 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5114 | 1 | — | 0100-giac-1.js |
| symbolNote | 5117 | 21 | — | 0100-giac-1.js |
| inchNote | 5138 | 11 | — | 0100-giac-1.js |
| cutMessage | 5150 | 6 | — | 0100-giac-1.js |
| commit | 5174 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5190 | 3 | — | 0100-giac-1.js |
| commitWork | 5193 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5474 | 1 | — | 0100-giac-1.js |
| keptStale | 5475 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5477 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5481 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5490 | 12 | — | 0100-giac-1.js |
| keepLine | 5502 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5543 | 20 | — | 0100-giac-1.js |
| releaseKept | 5565 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5597 | 1 | — | 0100-giac-1.js |
| keptCut | 5604 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5655 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5680 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5690 | 16 | — | 0100-giac-1.js |
| definitionMade | 5706 | 24 | — | 0100-giac-1.js |
| setInput | 5730 | 12 | — | 0100-giac-1.js |
| hasAns | 5748 | 1 | — | 0110-giac-2.js |
| ansResolved | 5749 | 14 | — | 0110-giac-2.js |
| ansAgain | 5768 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5792 | 7 | — | 0110-giac-2.js |
| announce | 5824 | 7 | — | 0110-giac-2.js |
| formBoxes | 5857 | 1 | — | 0110-giac-2.js |
| cfRow | 5859 | 1 | — | 0110-giac-2.js |
| cfCol | 5860 | 1 | — | 0110-giac-2.js |
| cfOp | 5861 | 1 | — | 0110-giac-2.js |
| cfBig | 5862 | 1 | — | 0110-giac-2.js |
| cfT | 5863 | 1 | — | 0110-giac-2.js |
| cfLbl | 5864 | 1 | — | 0110-giac-2.js |
| textWidth | 5964 | 1 | — | 0110-giac-2.js |
| cfTeX | 5966 | 1 | — | 0110-giac-2.js |
| renderTeX | 5967 | 4 | — | 0110-giac-2.js |
| scanBox | 5975 | 11 | — | 0110-giac-2.js |
| boxText | 5987 | 5 | — | 0110-giac-2.js |
| asUnknown | 5995 | 5 | — | 0110-giac-2.js |
| formUnknown | 6003 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6005 | 9 | — | 0110-giac-2.js |
| formVar | 6015 | 5 | — | 0110-giac-2.js |
| formValue | 6020 | 10 | — | 0110-giac-2.js |
| eqNames | 6031 | 4 | — | 0110-giac-2.js |
| countEq | 6035 | 1 | — | 0110-giac-2.js |
| formProblems | 6037 | 36 | — | 0110-giac-2.js |
| formMissing | 6074 | 9 | — | 0110-giac-2.js |
| openForm | 6084 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6207 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6269 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6293 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6343 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6347 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6382 | 7 | — | 0110-giac-2.js |
| showCellPos | 6389 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6394 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6423 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6433 | 1 | — | 0110-giac-2.js |
| buildEquations | 6434 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6468 | 2 | — | 0110-giac-2.js |
| removeEquation | 6470 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6481 | 6 | — | 0110-giac-2.js |
| eqSide | 6488 | 5 | — | 0110-giac-2.js |
| solveExpr | 6493 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6507 | 4 | — | 0110-giac-2.js |
| closeForm | 6511 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6523 | 4 | — | 0110-giac-2.js |
| focusBox | 6530 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6539 | 11 | — | 0110-giac-2.js |
| formEnter | 6553 | 17 | — | 0110-giac-2.js |
| formChanged | 6570 | 68 | — | 0110-giac-2.js |
| revealResult | 6642 | 14 | — | 0110-giac-2.js |
| formInsert | 6657 | 17 | — | 0110-giac-2.js |
| formCalculate | 6674 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6707 | 8 | — | 0110-giac-2.js |
| formRestore | 6715 | 8 | — | 0110-giac-2.js |
| formRemember | 6724 | 19 | — | 0110-giac-2.js |
| keepDraft | 6746 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6751 | 5 | — | 0110-giac-2.js |
| formStep | 6757 | 14 | — | 0110-giac-2.js |
| formClear | 6771 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6782 | 23 | — | 0110-giac-2.js |
| matrixCells | 6806 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6816 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6829 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6846 | 11 | — | 0110-giac-2.js |
| pasteValue | 6859 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6867 | 10 | — | 0110-giac-2.js |
| pastedValues | 6878 | 12 | — | 0110-giac-2.js |
| pasteText | 6892 | 6 | — | 0110-giac-2.js |
| clipApi | 6901 | 1 | — | 0110-giac-2.js |
| clipShow | 6904 | 4 | — | 0110-giac-2.js |
| clipLook | 6908 | 8 | — | 0110-giac-2.js |
| clipPaste | 6916 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6929 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6996 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7005 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7034 | 27 | — | 0110-giac-2.js |
| parseBlock | 7061 | 17 | — | 0110-giac-2.js |
| formPaste | 7078 | 42 | — | 0110-giac-2.js |
| splitTop | 7122 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7133 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7176 | 9 | — | 0110-giac-2.js |
| hasX | 7191 | 1 | — | 0110-giac-2.js |
| r6 | 7192 | 1 | — | 0110-giac-2.js |
| eqVars | 7193 | 4 | — | 0110-giac-2.js |
| formGraphable | 7197 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7217 | 12 | — | 0110-giac-2.js |
| around | 7229 | 1 | — | 0110-giac-2.js |
| pairText | 7230 | 1 | — | 0110-giac-2.js |
| formGraph | 7231 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7315 | 11 | — | 0120-giac-3.js |
| plotSystem | 7327 | 15 | — | 0120-giac-3.js |
| matrixRows | 7353 | 15 | — | 0120-giac-3.js |
| graphRoute | 7368 | 39 | — | 0120-giac-3.js |
| graphOf | 7407 | 23 | — | 0120-giac-3.js |
| graphLabel | 7431 | 2 | — | 0120-giac-3.js |
| plottable | 7438 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7447 | 1 | — | 0120-giac-3.js |
| beforeClose | 7449 | 4 | — | 0120-giac-3.js |
| selectBox | 7455 | 17 | — | 0120-giac-3.js |
| firstPart | 7474 | 1 | — | 0120-giac-3.js |
| referenceParts | 7488 | 1 | — | 0120-giac-3.js |
| referenceText | 7489 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7490 | 1 | — | 0120-giac-3.js |
| lineRefs | 7492 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7493 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7520 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7541 | 22 | — | 0120-giac-3.js |
| putAns | 7567 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7578 | 1 | — | 0120-giac-3.js |
| isOwnName | 7589 | 1 | — | 0120-giac-3.js |
| ansApart | 7590 | 1 | — | 0120-giac-3.js |
| ansFixed | 7591 | 12 | — | 0120-giac-3.js |
| ansNot | 7603 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7617 | 1 | — | 0120-giac-3.js |
| hasConstant | 7648 | 4 | — | 0120-giac-3.js |
| rowValue | 7653 | 9 | — | 0120-giac-3.js |
| insertText | 7665 | 1 | — | 0120-giac-3.js |
| wrapValue | 7666 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7669 | 7 | — | 0120-giac-3.js |
| roundHowText | 7677 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7683 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7689 | 1 | — | 0120-giac-3.js |
| sureZeros | 7694 | 5 | — | 0120-giac-3.js |
| farFrom | 7700 | 8 | — | 0120-giac-3.js |
| halfUlp | 7709 | 1 | — | 0120-giac-3.js |
| keptValue | 7717 | 8 | — | 0120-giac-3.js |
| applyUnc | 7727 | 1 | — | 0120-giac-3.js |
| settlePM | 7732 | 1 | — | 0120-giac-3.js |
| settleUnc | 7737 | 23 | — | 0120-giac-3.js |
| pmRight | 7777 | 1 | — | 0120-giac-3.js |
| lossKind | 7778 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7793 | 1 | — | 0120-giac-3.js |
| lossFound | 7797 | 18 | — | 0120-giac-3.js |
| settleLoss | 7817 | 35 | — | 0120-giac-3.js |
| lossPreview | 7854 | 6 | — | 0120-giac-3.js |
| decParts | 7862 | 1 | — | 0120-giac-3.js |
| sigDigits | 7864 | 1 | — | 0120-giac-3.js |
| roundSig | 7866 | 1 | — | 0120-giac-3.js |
| decAgree | 7868 | 1 | — | 0120-giac-3.js |
| curPrecision | 7870 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7874 | 1 | — | 0120-giac-3.js |
| ansBack | 7890 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7908 | 1 | — | 0120-giac-3.js |
| bigGet | 7914 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7917 | 1 | — | 0120-giac-3.js |
| bigTried | 7918 | 1 | — | 0120-giac-3.js |
| hpGet | 7919 | 1 | — | 0120-giac-3.js |
| selUnc | 7923 | 5 | — | 0120-giac-3.js |
| lineUsable | 7929 | 1 | — | 0120-giac-3.js |
| refApprox | 7931 | 7 | — | 0120-giac-3.js |
| refineRefs | 7942 | 36 | — | 0120-giac-3.js |
| askExact | 7984 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7992 | 10 | — | 0120-giac-3.js |
| knowSure | 8004 | 26 | — | 0120-giac-3.js |
| sureRefs | 8031 | 6 | — | 0120-giac-3.js |
| lineAgain | 8042 | 1 | — | 0120-giac-3.js |
| ungrouped | 8043 | 1 | — | 0120-giac-3.js |
| bigExact | 8044 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8085 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8097 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8103 | 4 | — | 0120-giac-3.js |
| insertResult | 8108 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8146 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8155 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8157 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8163 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8164 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8172 | 1 | — | 0120-giac-3.js |
| renderHistory | 8180 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8219 | 4 | — | 0120-giac-3.js |
| drawOlder | 8223 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8238 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8242 | 12 | — | 0120-giac-3.js |
| historyItem | 8255 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8318 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8344 | 16 | — | 0120-giac-3.js |
| oneItems | 8367 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8368 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8369 | 11 | — | 0120-giac-3.js |
| oneLines | 8380 | 14 | — | 0120-giac-3.js |
| edgeFade | 8396 | 6 | — | 0120-giac-3.js |
| fadeSel | 8406 | 1 | — | 0120-giac-3.js |
| fadesIn | 8407 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8420 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8432 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8462 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8514 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8515 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8523 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8558 | 1 | — | 0120-giac-3.js |
| historyMenu | 8559 | 93 | — | 0120-giac-3.js |
| functionOfX | 8655 | 8 | — | 0120-giac-3.js |
| outerParens | 8664 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8683 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8742 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8752 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8762 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8775 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8779 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8791 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8793 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8806 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8809 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8829 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8835 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8836 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8843 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8873 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8874 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8878 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8896 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9014 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9061 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9252 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9314 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9349 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9370 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10484 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10498 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10501 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10507 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10508 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10525 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10529 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10530 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10542 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10552 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10614 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10654 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10784 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10826 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10833 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10834 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10846 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10847 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10848 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10849 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10855 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10881 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10890 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10956 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10998 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11007 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11016 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11025 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11035 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11049 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11065 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11070 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11082 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11083 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11085 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11088 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11094 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11107 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11108 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11110 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11117 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11135 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11146 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11151 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11165 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11181 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11188 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11196 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11197 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11246 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11248 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11292 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11310 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11318 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11339 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11340 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11353 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11369 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11403 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11417 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11424 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11425 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11437 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11442 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11602 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11612 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11630 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11639 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11660 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11666 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11687 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11693 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11703 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11718 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11750 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11755 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11794 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11824 | 4 | — | 0150-a-line-of-the.js |
| layers | 11828 | 17 | — | 0150-a-line-of-the.js |
| panel | 11847 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11892 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 11967 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11975 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11996 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12001 | 14 | — | 0160-examples.js |
| runStarter | 12015 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12025 | 1 | — | 0160-examples.js |
| useExample | 12167 | 5 | — | 0160-examples.js |
| openExamples | 12172 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12206 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12246 | 7 | — | 0170-catalogs.js |
| catName | 12290 | 1 | — | 0170-catalogs.js |
| openCatalog | 12409 | 73 | — | 0170-catalogs.js |
| localName | 12487 | 6 | — | 0170-catalogs.js |
| catalogRow | 12493 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12534 | 11 | — | 0170-catalogs.js |
| useItem | 12545 | 5 | — | 0170-catalogs.js |
| unitText | 12587 | 5 | — | 0170-catalogs.js |
| loadSugData | 12592 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12599 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12627 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12643 | 15 | — | 0170-catalogs.js |
| unitsIn | 12660 | 14 | — | 0170-catalogs.js |
| unitNote | 12674 | 1 | — | 0170-catalogs.js |
| conversionChips | 12709 | 13 | — | 0170-catalogs.js |
| nameChips | 12724 | 40 | — | 0170-catalogs.js |
| unitCategory | 12765 | 4 | — | 0170-catalogs.js |
| showSuggest | 12769 | 11 | — | 0170-catalogs.js |
| applySuggest | 12781 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12802 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12844 | 62 | — | 0170-catalogs.js |
| argContext | 12912 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12930 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12967 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12995 | 1 | — | 0180-plot.js |
| topParts | 12997 | 12 | — | 0180-plot.js |
| topEquals | 13010 | 9 | — | 0180-plot.js |
| polarText | 13020 | 1 | — | 0180-plot.js |
| lineItems | 13022 | 28 | — | 0180-plot.js |
| equal2dKey | 13054 | 1 | — | 0180-plot.js |
| equal2dFor | 13055 | 9 | — | 0180-plot.js |
| plotItems | 13064 | 7 | — | 0180-plot.js |
| itemDefines | 13074 | 1 | — | 0180-plot.js |
| boxKind | 13089 | 1 | — | 0180-plot.js |
| tRange | 13091 | 1 | — | 0180-plot.js |
| sampleCurve | 13093 | 27 | — | 0180-plot.js |
| marchCells | 13122 | 48 | — | 0180-plot.js |
| gridAxis | 13170 | 1 | — | 0180-plot.js |
| computeImplicit | 13172 | 50 | — | 0180-plot.js |
| implicitWindow | 13223 | 8 | — | 0180-plot.js |
| shownExpr | 13234 | 1 | — | 0180-plot.js |
| setItems | 13235 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13275 | 1 | — | 0190-sliders.js |
| sliderLetters | 13277 | 10 | — | 0190-sliders.js |
| withSliders | 13288 | 4 | — | 0190-sliders.js |
| sliderOf | 13295 | 9 | — | 0190-sliders.js |
| sliderSet | 13304 | 5 | — | 0190-sliders.js |
| sliderValues | 13309 | 5 | — | 0190-sliders.js |
| sliderShown | 13314 | 1 | — | 0190-sliders.js |
| sliderBox | 13317 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13445 | 22 | — | 0190-sliders.js |
| sliderGif | 13469 | 39 | — | 0190-sliders.js |
| frameWithBand | 13509 | 12 | — | 0190-sliders.js |
| closedCurve | 13523 | 6 | — | 0190-sliders.js |
| selfCrossings | 13535 | 35 | — | 0190-sliders.js |
| crossesItself | 13570 | 38 | — | 0190-sliders.js |
| overlapShare | 13611 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13647 | 1 | — | 0190-sliders.js |
| curveValue | 13648 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13664 | 23 | — | 0190-sliders.js |
| computeCurves | 13687 | 12 | — | 0190-sliders.js |
| curvesBox | 13700 | 8 | — | 0190-sliders.js |
| drawCurves | 13708 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13728 | 10 | — | 0190-sliders.js |
| openPlot | 13738 | 204 | — | 0190-sliders.js |
| openPlotWith | 13950 | 30 | — | 0190-sliders.js |
| askEngine | 13985 | 4 | — | 0190-sliders.js |
| askNumber | 13994 | 4 | — | 0190-sliders.js |
| askText | 14000 | 1 | — | 0190-sliders.js |
| withoutC | 14004 | 8 | — | 0190-sliders.js |
| applyPending | 14013 | 45 | — | 0190-sliders.js |
| compute | 14058 | 98 | — | 0190-sliders.js |
| autoView | 14156 | 50 | — | 0190-sliders.js |
| ctlRoom | 14207 | 4 | — | 0190-sliders.js |
| withoutRoom | 14212 | 5 | — | 0190-sliders.js |
| gifRoom | 14218 | 5 | — | 0190-sliders.js |
| niceStep | 14223 | 6 | — | 0190-sliders.js |
| fmt | 14230 | 7 | — | 0190-sliders.js |
| gridValues | 14239 | 8 | — | 0190-sliders.js |
| viewOk | 14248 | 4 | — | 0190-sliders.js |
| draw | 14252 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14363 | 27 | — | 0190-sliders.js |
| shortValue | 14392 | 10 | — | 0190-sliders.js |
| zoom | 14402 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14433 | 134 | — | 0190-sliders.js |
| showPoint | 14567 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14593 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14641 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14642 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14647 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14663 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14667 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14668 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14683 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14712 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14722 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14743 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14795 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14799 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14800 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14802 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14806 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14817 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14828 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14838 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14864 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14880 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14901 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14908 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14915 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14934 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14952 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14954 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14967 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14994 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14996 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15001 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15014 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15022 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15024 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15044 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15067 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15073 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15080 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15099 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15130 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15142 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15155 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15157 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15162 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15168 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15169 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15171 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15172 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15179 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15190 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15218 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15286 | 62 | — | 0230-area.js |
| syncAreaBox | 15349 | 8 | — | 0230-area.js |
| setAreaOpen | 15359 | 11 | — | 0230-area.js |
| revToggled | 15372 | 11 | — | 0230-area.js |
| revFailed | 15391 | 6 | — | 0230-area.js |
| revLit | 15397 | 1 | — | 0230-area.js |
| revTo3d | 15398 | 25 | — | 0230-area.js |
| revHint | 15425 | 13 | — | 0230-area.js |
| revReady | 15440 | 7 | — | 0230-area.js |
| buildShapes | 15451 | 27 | — | 0230-area.js |
| buildShapes2d | 15478 | 1 | — | 0230-area.js |
| drawShape2d | 15481 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15493 | 23 | — | 0230-area.js |
| areaG | 15516 | 1 | — | 0230-area.js |
| areaTyped | 15520 | 1 | — | 0230-area.js |
| areaPairChanged | 15521 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15593 | 16 | — | 0230-area.js |
| findCrossings | 15613 | 35 | — | 0230-area.js |
| crossingsOver | 15651 | 12 | — | 0230-area.js |
| niceNumber | 15665 | 14 | — | 0230-area.js |
| short | 15679 | 1 | — | 0230-area.js |
| splitRoots | 15681 | 8 | — | 0230-area.js |
| computeArea | 15692 | 11 | — | 0230-area.js |
| areaNotDrawn | 15704 | 10 | — | 0230-area.js |
| areaKey | 15715 | 4 | — | 0230-area.js |
| showAreaMode | 15719 | 7 | — | 0230-area.js |
| setAreaMode | 15726 | 11 | — | 0230-area.js |
| revealArea | 15738 | 9 | — | 0230-area.js |
| computeAreaOnly | 15748 | 75 | — | 0230-area.js |
| seriesY | 15825 | 11 | — | 0230-area.js |
| drawArea | 15836 | 88 | — | 0230-area.js |
| fmtK | 15925 | 5 | — | 0230-area.js |
| revState | 15931 | 4 | — | 0230-area.js |
| revUndoable | 15935 | 12 | — | 0230-area.js |
| revRestore | 15947 | 7 | — | 0230-area.js |
| revOpen | 15955 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15974 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15975 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15977 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15982 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15994 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15997 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16012 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16046 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16053 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16061 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16082 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16092 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16096 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16151 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16153 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16291 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16318 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16401 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16547 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16579 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16592 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16608 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16609 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16611 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16623 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16636 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16643 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16647 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16658 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16864 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16881 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17046 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17064 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17067 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17091 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17111 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17118 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17143 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17156 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17222 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17335 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17370 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17383 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17413 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17435 | 1 | — | 0260-volume.js |
| shapeTo3d | 17437 | 7 | — | 0260-volume.js |
| buildVolume3d | 17444 | 143 | — | 0260-volume.js |
| volumeAuto | 17589 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17601 | 6 | — | 0260-volume.js |
| drawSphere | 17609 | 26 | — | 0260-volume.js |
| clearVolume | 17636 | 8 | — | 0260-volume.js |
| setVolumeShade | 17646 | 15 | — | 0260-volume.js |
| solidNow | 17669 | 7 | — | 0260-volume.js |
| showSolidValues | 17676 | 17 | — | 0260-volume.js |
| solidRefresh | 17694 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17699 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17706 | 30 | — | 0260-volume.js |
| volumeSetup | 17737 | 10 | — | 0260-volume.js |
| realRegion | 17757 | 10 | — | 0260-volume.js |
| findRealRegion | 17767 | 58 | — | 0260-volume.js |
| signChanges | 17826 | 9 | — | 0260-volume.js |
| polar | 17835 | 1 | — | 0260-volume.js |
| regionExpr | 17838 | 6 | — | 0260-volume.js |
| regionNumeric | 17846 | 10 | — | 0260-volume.js |
| regionDigits | 17857 | 1 | — | 0260-volume.js |
| regionExact | 17863 | 1 | — | 0260-volume.js |
| regionIntegral | 17866 | 9 | — | 0260-volume.js |
| aboutValue | 17876 | 1 | — | 0260-volume.js |
| computeVolume | 17879 | 32 | — | 0260-volume.js |
| encOffer | 17914 | 9 | — | 0260-volume.js |
| computeSurface | 17925 | 64 | — | 0260-volume.js |
| encD | 18012 | 1 | — | 0260-volume.js |
| encGrid | 18014 | 5 | — | 0260-volume.js |
| encParts | 18020 | 22 | — | 0260-volume.js |
| encEdge | 18044 | 14 | — | 0260-volume.js |
| nearSimples | 18059 | 12 | — | 0260-volume.js |
| nearSimple | 18071 | 1 | — | 0260-volume.js |
| shiftSq | 18073 | 1 | — | 0260-volume.js |
| encValues | 18075 | 1 | — | 0260-volume.js |
| encRound | 18077 | 39 | — | 0260-volume.js |
| encRect | 18118 | 33 | — | 0260-volume.js |
| encSum | 18153 | 28 | — | 0260-volume.js |
| encNumeric | 18183 | 6 | — | 0260-volume.js |
| encText | 18190 | 12 | — | 0260-volume.js |
| encExpr | 18204 | 13 | — | 0260-volume.js |
| encIntegral | 18219 | 20 | — | 0260-volume.js |
| encRegion | 18242 | 34 | — | 0260-volume.js |
| computeEnclosed | 18277 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18367 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18368 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18381 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18393 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18414 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18416 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18516 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18589 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18606 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18606 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18608 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18615 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18630 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18638 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18644 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18678 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18688 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18700 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18784 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18790 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18799 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18878 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18880 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18889 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18914 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18945 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19011 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19031 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19044 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19055 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19056 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19062 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19120 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19121 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19121 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19122 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19123 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19124 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19125 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19162 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19176 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19177 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19183 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19207 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19216 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19251 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19258 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19261 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19268 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19286 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19290 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19316 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19323 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19328 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19329 | 184 | — | 0290-3d-plot-1.js |
| zRange3d | 19514 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19527 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19577 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19585 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19601 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19635 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19653 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19654 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19661 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19667 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19679 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19684 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19699 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19718 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19739 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19789 | 10 | — | 0290-3d-plot-1.js |
| labText | 19800 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19803 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19804 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19815 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19830 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19835 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19854 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19869 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19898 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19900 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19902 | 1 | — | 0290-3d-plot-1.js |
| digits | 19904 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19914 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19918 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19925 | 29 | — | 0290-3d-plot-1.js |
| digText | 19955 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19964 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19966 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19968 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19972 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19984 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20064 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20073 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20089 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20096 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20269 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20296 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20325 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20346 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20358 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20371 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20384 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20442 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20445 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20474 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20552 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20583 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20624 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20669 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20676 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20682 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20691 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20696 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20702 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20703 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20704 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20708 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20709 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20710 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20718 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20770 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20794 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20851 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20881 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20914 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20938 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20945 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21004 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21011 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21222 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21241 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21284 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21287 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21288 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21290 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21294 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21300 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21415 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21464 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21484 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21619 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21632 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21689 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21810 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21975 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22018 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22219 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22240 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22242 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22253 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22272 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22303 | 1 | — | 0310-3d-plot-3.js |
| pp | 22305 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22308 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22315 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22325 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22332 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22370 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22410 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22418 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22425 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22455 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22457 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22464 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22481 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22495 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22570 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22685 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22755 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22784 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22837 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22862 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22921 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22933 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23185 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23189 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23976 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23989 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24010 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24041 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24261 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24262 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24264 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24273 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24274 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24276 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24279 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24280 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24286 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24297 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24298 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24311 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24344 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24358 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24378 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24401 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24425 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24446 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24461 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24481 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24507 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24517 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24541 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24554 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24580 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25117 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25123 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25125 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25144 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25202 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25206 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25212 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25220 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25232 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25438 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25441 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25444 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25445 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25446 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25472 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25479 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25491 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25500 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25520 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25543 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25549 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25553 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25572 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25610 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25654 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25688 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25690 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25691 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25697 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25699 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25711 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25724 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25736 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25747 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25766 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25779 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25801 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25808 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25820 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25825 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25870 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25898 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25913 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25950 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26018 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26238 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26263 | 14 | — | 0380-user-definitions.js |
| noteNames | 26278 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26297 | 8 | — | 0380-user-definitions.js |
| noArgument | 26306 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26307 | 27 | — | 0380-user-definitions.js |
| renameDef | 26338 | 9 | — | 0380-user-definitions.js |
| defsNow | 26348 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26354 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26370 | 1 | — | 0380-user-definitions.js |
| openDefs | 26371 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26517 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26525 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26544 | 9 | — | 0390-exchange-rates.js |
| openRates | 26553 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26587 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26597 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26598 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26607 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26618 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26628 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26672 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26693 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26705 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26718 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26731 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26732 | 28 | — | 0400-history-search-selection.js |
| selKey | 26765 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26766 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26790 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26815 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26823 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26852 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26860 | 12 | — | 0400-history-search-selection.js |
| selMore | 26872 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26945 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26950 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26962 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26963 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26979 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26988 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27013 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27038 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27052 | 7 | — | 0410-memory-keys.js |
| showMemory | 27059 | 10 | — | 0410-memory-keys.js |
| memOp | 27075 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27093 | 3 | — | 0410-memory-keys.js |
| memAdd | 27098 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27164 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27169 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27186 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27196 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27202 | 5 | — | 0420-what-is-new.js |
| closeNews | 27209 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27210 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27261 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27284 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27285 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27288 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27299 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27301 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27330 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27340 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27345 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27354 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27404 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27406 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27422 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27431 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27440 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27458 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27480 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27498 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27507 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27524 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27527 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27533 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27542 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27552 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27563 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27587 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27608 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27609 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27623 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27629 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27635 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27650 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27754 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27761 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27789 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27795 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27804 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27811 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27818 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27820 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27826 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27831 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27836 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27837 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27838 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27847 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27852 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27863 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27870 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27894 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27897 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27914 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27945 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27952 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27955 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27958 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27962 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27973 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27992 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28211 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28229 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28231 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28239 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28242 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28251 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28258 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28265 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28293 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28294 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28298 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28310 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28324 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28386 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28419 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28507 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28520 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28553 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28617 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28619 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28657 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28664 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28666 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28667 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28669 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28669 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28671 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28673 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28676 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28680 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28680 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28682 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28683 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28684 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28686 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28688 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28701 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28705 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28706 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28710 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28769 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28779 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28789 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28887 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28961 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29010 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29084 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29124 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29130 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29188 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29195 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29197 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29217 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29218 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29219 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29221 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29224 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29225 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29271 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29286 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29290 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29296 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29302 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29348 | 1 | — | 0450-conversion.js |
| fuelFrom | 29349 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29352 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29371 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29373 | 5 | — | 0460-statistics-1.js |
| statNum | 29379 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29394 | 5 | — | 0460-statistics-1.js |
| statVal | 29403 | 4 | — | 0460-statistics-1.js |
| statPlain | 29415 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29426 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29438 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29450 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29463 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29470 | 4 | — | 0460-statistics-1.js |
| statMedian | 29480 | 1 | — | 0460-statistics-1.js |
| statSum | 29484 | 5 | — | 0460-statistics-1.js |
| statOne | 29490 | 17 | — | 0460-statistics-1.js |
| allSame | 29510 | 1 | — | 0460-statistics-1.js |
| statLine | 29513 | 17 | — | 0460-statistics-1.js |
| statR2 | 29532 | 10 | — | 0460-statistics-1.js |
| statModels | 29543 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29660 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29673 | 21 | — | 0460-statistics-1.js |
| slipKey | 29722 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29724 | 155 | — | 0460-statistics-1.js |
| importDecode | 29894 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29911 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29932 | 7 | — | 0460-statistics-1.js |
| importParse | 29940 | 33 | — | 0460-statistics-1.js |
| importFailText | 29973 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29984 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29999 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30074 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30098 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30104 | 2 | — | 0460-statistics-1.js |
| noteWord | 30108 | 1 | — | 0460-statistics-1.js |
| noteUses | 30110 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30124 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30798 | 9 | — | 0460-statistics-1.js |
| DISTS | 30808 | 7 | — | 0460-statistics-1.js |
| distCheck | 30817 | 7 | — | 0460-statistics-1.js |
| distPdf | 30825 | 14 | — | 0460-statistics-1.js |
| distMoments | 30860 | 7 | — | 0470-statistics-2.js |
| distRange | 30867 | 8 | — | 0470-statistics-2.js |
| distExpr | 30881 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30898 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30941 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30969 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30985 | 8 | — | 0470-statistics-2.js |
| tickNum | 30993 | 1 | — | 0470-statistics-2.js |
| binStep | 30997 | 10 | — | 0470-statistics-2.js |
| statPoly | 31008 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31029 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31031 | 1 | — | 0470-statistics-2.js |
| statsNow | 31037 | 1 | — | 0470-statistics-2.js |
| statsWith | 31044 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31056 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31079 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31093 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31835 | 5 | — | 0470-statistics-2.js |
| convertPane | 31842 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31849 | 207 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32262 | 1 | — | 0480-tools-1.js |
| toolMatches | 32263 | 6 | — | 0480-tools-1.js |
| toolTexts | 32274 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32287 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32296 | 4 | — | 0480-tools-1.js |
| toolMoment | 32305 | 1 | — | 0480-tools-1.js |
| toolCopy | 32306 | 1 | — | 0480-tools-1.js |
| toolKeep | 32307 | 1 | — | 0480-tools-1.js |
| toolMemo | 32309 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32310 | 1 | — | 0480-tools-1.js |
| itApi | 32311 | 8 | — | 0480-tools-1.js |
| loadCAD | 32320 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32326 | 4 | — | 0480-tools-1.js |
| cadApi | 32330 | 12 | — | 0480-tools-1.js |
| openCAD | 32342 | 4 | — | 0480-tools-1.js |
| pickCad | 32348 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32373 | 8 | — | 0480-tools-1.js |
| cadArrived | 32381 | 26 | — | 0480-tools-1.js |
| loadAR | 32408 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32411 | 4 | — | 0480-tools-1.js |
| arApi | 32417 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32424 | 3 | — | 0480-tools-1.js |
| loadTech | 32430 | 4 | — | 0480-tools-1.js |
| jsonOf | 32434 | 1 | — | 0480-tools-1.js |
| techApi | 32435 | 23 | — | 0480-tools-1.js |
| openTech | 32458 | 3 | — | 0480-tools-1.js |
| addToolLine | 32463 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32478 | 1 | — | 0480-tools-1.js |
| itKindOf | 32483 | 15 | — | 0480-tools-1.js |
| itWork | 32498 | 4 | — | 0480-tools-1.js |
| itPreview | 32503 | 8 | — | 0480-tools-1.js |
| itCommit | 32512 | 11 | — | 0480-tools-1.js |
| updateItBand | 32526 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32542 | 3 | — | 0480-tools-1.js |
| useTool | 32545 | 11 | — | 0480-tools-1.js |
| toolRow | 32556 | 5 | — | 0480-tools-1.js |
| openTools | 32561 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32627 | 2 | — | 0480-tools-1.js |
| PV | 32630 | 23 | — | 0480-tools-1.js |
| PHYS | 32655 | 144 | — | 0480-tools-1.js |
| sigDigits | 32800 | 8 | — | 0480-tools-1.js |
| sigRound | 32810 | 13 | — | 0480-tools-1.js |
| unitShow | 32824 | 1 | — | 0480-tools-1.js |
| supNum | 32825 | 1 | — | 0480-tools-1.js |
| unitDim | 32828 | 8 | — | 0480-tools-1.js |
| closedExpr | 32839 | 1 | — | 0480-tools-1.js |
| physValue | 32840 | 15 | — | 0480-tools-1.js |
| physParse | 32856 | 6 | — | 0480-tools-1.js |
| physSolve | 32863 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32904 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33099 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33100 | 1 | — | 0480-tools-1.js |
| prRng | 33103 | 5 | — | 0480-tools-1.js |
| prGcd | 33108 | 1 | — | 0480-tools-1.js |
| prQ | 33109 | 1 | — | 0480-tools-1.js |
| prQtext | 33110 | 1 | — | 0480-tools-1.js |
| prPoly | 33113 | 9 | — | 0480-tools-1.js |
| prMake | 33123 | 75 | — | 0480-tools-1.js |
| prSteps | 33199 | 1 | — | 0480-tools-1.js |
| prAsk | 33200 | 6 | — | 0480-tools-1.js |
| prAnswer | 33207 | 8 | — | 0480-tools-1.js |
| prParts | 33216 | 7 | — | 0480-tools-1.js |
| prJudge | 33224 | 23 | — | 0480-tools-1.js |
| prHint | 33248 | 11 | — | 0480-tools-1.js |
| prRedo | 33259 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33260 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33261 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33265 | 2 | — | 0480-tools-1.js |
| prIsIT | 33267 | 1 | — | 0480-tools-1.js |
| prSub | 33268 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33269 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33270 | 76 | — | 0480-tools-1.js |
| prAskIT | 33346 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33372 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33384 | 18 | — | 0480-tools-1.js |
| prHintIT | 33403 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33431 | 32 | — | 0480-tools-1.js |
| itGoName | 33579 | 6 | — | 0490-tools-2.js |
| itGo | 33585 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33590 | 23 | — | 0490-tools-2.js |
| openITIndex | 33613 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33627 | 13 | — | 0490-tools-2.js |
| prPrint | 33640 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33650 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33760 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33844 | 1 | — | 0490-tools-2.js |
| cardOf | 33853 | 1 | — | 0490-tools-2.js |
| levelName | 33854 | 1 | — | 0490-tools-2.js |
| openLearn | 33855 | 30 | — | 0490-tools-2.js |
| cardGraph | 33886 | 37 | — | 0490-tools-2.js |
| cardExample | 33927 | 18 | — | 0490-tools-2.js |
| cardSection | 33945 | 1 | — | 0490-tools-2.js |
| symLearned | 33962 | 1 | — | 0490-tools-2.js |
| symDictInto | 33963 | 26 | — | 0490-tools-2.js |
| symExample | 33993 | 7 | — | 0490-tools-2.js |
| symSlider | 34001 | 28 | — | 0490-tools-2.js |
| openSymCard | 34030 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34057 | 33 | — | 0490-tools-2.js |
| openCard | 34091 | 34 | — | 0490-tools-2.js |
| autoArgs | 34126 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34136 | 27 | — | 0490-tools-2.js |
| keyWhere | 34167 | 8 | — | 0490-tools-2.js |
| howShown | 34175 | 1 | — | 0490-tools-2.js |
| howGo | 34176 | 1 | — | 0490-tools-2.js |
| howRow | 34177 | 9 | — | 0490-tools-2.js |
| cardForLine | 34187 | 24 | — | 0490-tools-2.js |
| cardKeys | 34212 | 1 | — | 0490-tools-2.js |
| cardHow | 34217 | 7 | — | 0490-tools-2.js |
| lsE | 34225 | 1 | — | 0490-tools-2.js |
| lsS | 34226 | 1 | — | 0490-tools-2.js |
| ownText | 34228 | 1 | — | 0490-tools-2.js |
| lessonFill | 34239 | 10 | — | 0490-tools-2.js |
| prHow | 34251 | 1 | — | 0490-tools-2.js |
| unitSheet | 34254 | 10 | — | 0490-tools-2.js |
| newestLine | 34267 | 1 | — | 0490-tools-2.js |
| openToolId | 34268 | 1 | — | 0490-tools-2.js |
| open3dTry | 34269 | 7 | — | 0490-tools-2.js |
| needLine | 34276 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34277 | 36 | — | 0490-tools-2.js |
| openAppCard | 34313 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34332 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34337 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34345 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34357 | 8 | — | 0500-lists.js |
| openLists | 34365 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34375 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34442 | 2 | — | 0510-result-actions.js |
| copyActs | 34444 | 1 | — | 0510-result-actions.js |
| valueSheet | 34445 | 6 | — | 0510-result-actions.js |
| resultSheet | 34459 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34472 | 7 | — | 0510-result-actions.js |
| keepResult | 34486 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34660 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34868 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34910 | 1 | — | 0520-settings.js |
| updateChips | 34911 | 12 | — | 0520-settings.js |
| fitBar | 34931 | 6 | — | 0520-settings.js |
| fitEntry | 34951 | 15 | — | 0520-settings.js |
| fieldInSight | 34967 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34977 | 10 | — | 0520-settings.js |
| precisionOther | 34988 | 6 | — | 0520-settings.js |
| cycle | 34994 | 7 | — | 0520-settings.js |
| quickNow | 35005 | 1 | — | 0520-settings.js |
| quickSheet | 35006 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35028 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35050 | 5 | — | 0530-about.js |
| shareApp | 35056 | 6 | — | 0530-about.js |
| sendFeedback | 35064 | 9 | — | 0530-about.js |
| openAbout | 35073 | 51 | — | 0530-about.js |
| loadLicenses | 35125 | 10 | — | 0530-about.js |
| openLicenses | 35135 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35165 | 1 | — | 0540-pro.js |
| proPrompt | 35171 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35208 | 5 | — | 0540-pro.js |
| openTerms | 35216 | 1 | — | 0540-pro.js |
| cautionLine | 35222 | 4 | — | 0540-pro.js |
| joinSentences | 35227 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35232 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35244 | 1 | — | 0540-pro.js |
| PRO_LINE | 35246 | 24 | — | 0540-pro.js |
| PRO_INFO | 35271 | 32 | — | 0540-pro.js |
| proFeatures | 35307 | 7 | — | 0540-pro.js |
| proIco | 35337 | 6 | — | 0540-pro.js |
| freeFeatures | 35344 | 6 | — | 0540-pro.js |
| openPro | 35350 | 7 | — | 0540-pro.js |
| proStrip | 35361 | 18 | — | 0540-pro.js |
| fillPro | 35379 | 78 | — | 0540-pro.js |
| buyPro | 35457 | 4 | — | 0540-pro.js |
| restorePro | 35461 | 5 | — | 0540-pro.js |
| proChanged | 35467 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35483 | 30 | — | 0550-export.js |
| plainNumber | 35518 | 4 | — | 0550-export.js |
| clearHistImport | 35530 | 4 | histImport | 0550-export.js |
| importHistory | 35534 | 6 | histImport | 0550-export.js |
| csvContext | 35555 | 6 | — | 0550-export.js |
| readContext | 35561 | 13 | — | 0550-export.js |
| mapSnapshot | 35574 | 1 | — | 0550-export.js |
| fitFormOk | 35579 | 1 | — | 0550-export.js |
| histArith | 35580 | 1 | — | 0550-export.js |
| histValueOk | 35581 | 1 | — | 0550-export.js |
| saysExact | 35584 | 1 | — | 0550-export.js |
| keptValueOk | 35585 | 1 | — | 0550-export.js |
| histDec | 35593 | 1 | — | 0550-export.js |
| histKindCell | 35601 | 1 | — | 0550-export.js |
| histValueCell | 35609 | 1 | — | 0550-export.js |
| histSolFits | 35612 | 9 | — | 0550-export.js |
| histValueFits | 35624 | 21 | — | 0550-export.js |
| histToolFromFile | 35649 | 15 | — | 0550-export.js |
| exprForm | 35668 | 1 | — | 0550-export.js |
| histKeyExpr | 35669 | 1 | — | 0550-export.js |
| histFromComma | 35671 | 7 | — | 0550-export.js |
| histFromFile | 35682 | 6 | — | 0550-export.js |
| histExprFromFile | 35691 | 4 | — | 0550-export.js |
| histMinute | 35697 | 1 | — | 0550-export.js |
| histFileSame | 35710 | 23 | — | 0550-export.js |
| histAnswerKey | 35736 | 6 | — | 0550-export.js |
| histSameLine | 35745 | 2 | — | 0550-export.js |
| renumberRead | 35751 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35766 | 6 | — | 0550-export.js |
| parseHistoryFile | 35773 | 94 | — | 0550-export.js |
| histCsvKey | 35892 | 1 | — | 0550-export.js |
| readHistoryFile | 35901 | 85 | histPinned | 0550-export.js |
| historyFileText | 35990 | 1 | — | 0550-export.js |
| exportHistory | 35993 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36024 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36029 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36037 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36047 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36053 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36062 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36080 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36110 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36133 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36140 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36175 | 7 | — | 0570-back-pause.js |
| resetKeys | 36186 | 5 | — | 0570-back-pause.js |
| resetSheet | 36191 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36216 | 12 | — | 0570-back-pause.js |
| undoReady | 36230 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36234 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36236 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36239 | 7 | — | 0570-back-pause.js |
| resetAll | 36246 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36276 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36285 | 23 | — | 0570-back-pause.js |
| defsOf | 36308 | 1 | — | 0570-back-pause.js |
| namesGone | 36310 | 10 | — | 0570-back-pause.js |
| putBackLater | 36323 | 7 | — | 0570-back-pause.js |
| lostSheet | 36332 | 10 | — | 0570-back-pause.js |
| resetUndo | 36342 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36403 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36412 | 4 | — | 0570-back-pause.js |
| plainObj | 36416 | 1 | — | 0570-back-pause.js |
| keptInner | 36418 | 1 | — | 0570-back-pause.js |
| nameOk | 36420 | 1 | — | 0570-back-pause.js |
| textOk | 36421 | 1 | — | 0570-back-pause.js |
| defVarOk | 36422 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36423 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36426 | 2 | — | 0570-back-pause.js |
| backupValue | 36429 | 57 | — | 0570-back-pause.js |
| backupCheck | 36489 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36538 | 4 | — | 0570-back-pause.js |
| utf8Size | 36563 | 10 | — | 0570-back-pause.js |
| megabytes | 36573 | 1 | — | 0570-back-pause.js |
| groupedInt | 36574 | 1 | — | 0570-back-pause.js |
| backupOver | 36576 | 35 | — | 0570-back-pause.js |
| backupData | 36612 | 24 | — | 0570-back-pause.js |
| backupExport | 36636 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36673 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36687 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36705 | 13 | — | 0570-back-pause.js |
| backupArrived | 36719 | 7 | — | 0570-back-pause.js |
| backupSheet | 36727 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36757 | 1 | — | 0570-back-pause.js |
| defineEach | 36759 | 13 | — | 0570-back-pause.js |
| backupApply | 36772 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36823 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36824 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36857 | 3 | — | 0580-boot.js |
| activeSkin | 36860 | 1 | — | 0580-boot.js |
| skinFace | 36862 | 6 | — | 0580-boot.js |
| openSettingAt | 36869 | 8 | — | 0580-boot.js |
| openThemes | 36878 | 5 | — | 0580-boot.js |
| closeSkinTip | 36888 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36889 | 21 | skinTip | 0580-boot.js |
| tellBars | 36913 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36923 | 7 | — | 0580-boot.js |
| addKeyHint | 36931 | 4 | — | 0580-boot.js |
| syncKeyHints | 36935 | 6 | — | 0580-boot.js |
| fitKeyHints | 36943 | 13 | — | 0580-boot.js |
| applyTheme | 36957 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36988 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37012 | 19 | — | 0580-boot.js |
| chooseLanguage | 37034 | 5 | — | 0580-boot.js |
| langAutoLabel | 37040 | 5 | — | 0580-boot.js |
| langAutoNote | 37045 | 1 | — | 0580-boot.js |
| setLanguage | 37046 | 25 | — | 0580-boot.js |
| boot | 37095 | 29 | — | 0580-boot.js |
| startupMark | 37129 | 8 | — | 0580-boot.js |
| startEngine | 37137 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
