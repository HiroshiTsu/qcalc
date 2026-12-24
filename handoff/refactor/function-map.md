# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,970、ページの関数の一番上の関数 1,645、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23010 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30900 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29931 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24397 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5192 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22754 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25835 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27799 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34463 | 208 | settings | 0520-settings.js |
| openPlot | 13641 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31652 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| curveSolidShape | 16564 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25049 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21840 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32711 | 189 | tools | 0480-tools-1.js |
| openWhole | 8979 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19158 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20833 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19924 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16787 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21632 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11348 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29531 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26188 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32453 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16307 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17350 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4667 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16059 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14339 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11516 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1788 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2779 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28033 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1632 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10709 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1795 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2284 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2520 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26360 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8102 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2744 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26488 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29804 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1792 | 48 | 2 | keepLine, releaseKept |
| histSel | 1770 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1797 | 7 | 2 | liveCell, liveCellOff |
| page | 2079 | 7 | 2 | setPage, settingsChanged |
| sugData | 12465 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1772 | 5 | 2 | memAdd, memOp |
| backupTip | 36597 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1770 | 4 | 2 | closeNews, showNews |
| fromBand | 1798 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5158 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5158 | 3 | 2 | commit, commitWork |
| skinTip | 36662 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1770 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1797 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1868 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1796 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5158 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11899 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12465 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35305 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3443 | 11 | 1 | startEngine |
| ansNos | 1650 | 10 | 1 | setAnsNos |
| PRO | 1198 | 6 | 1 | proChanged |
| keysFolded | 2328 | 6 | 1 | foldKeys |
| dualKeys | 2284 | 5 | 1 | applyDualKeys |
| histTouching | 1811 | 4 | 1 | histTouchEnd |
| rpnKeys | 2239 | 4 | 1 | buildKeypad |
| digitsSeen | 27237 | 4 | 1 | digitsMark |
| histReveal | 1801 | 3 | 1 | revealHistLine |
| pinch | 1928 | 3 | 1 | bindPinch |
| engineName | 34818 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1796 | 2 | 1 | showPreview |
| progEl | 2456 | 2 | 1 | progBand |
| previewTimer | 3443 | 2 | 1 | exprChanged |
| busyTimer | 5158 | 2 | 1 | commitWork |
| flashTimer | 5478 | 2 | 1 | flashRecorded |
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
| digitSpaces | 1105 | 23 | — | 0050-number-format.js |
| groupedRun | 1131 | 11 | — | 0050-number-format.js |
| barsProblem | 1145 | 5 | — | 0050-number-format.js |
| formatProblem | 1151 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1199 | 8 | — | 0060-pro.js |
| proOffered | 1207 | 1 | — | 0060-pro.js |
| hasPro | 1208 | 1 | — | 0060-pro.js |
| proGate | 1279 | 6 | — | 0060-pro.js |
| maxPrecision | 1285 | 1 | — | 0060-pro.js |
| try3dLeft | 1295 | 4 | — | 0060-pro.js |
| can3d | 1299 | 1 | — | 0060-pro.js |
| may3d | 1301 | 1 | — | 0060-pro.js |
| open3dOk | 1303 | 6 | — | 0060-pro.js |
| startTry3d | 1309 | 6 | — | 0060-pro.js |
| endTry3d | 1316 | 7 | — | 0060-pro.js |
| showTry3d | 1323 | 1 | — | 0060-pro.js |
| trycadLeft | 1328 | 1 | — | 0060-pro.js |
| trycadMark | 1332 | 1 | — | 0060-pro.js |
| trycadWasOn | 1333 | 1 | — | 0060-pro.js |
| cadOk | 1334 | 12 | — | 0060-pro.js |
| endTrycad | 1346 | 6 | — | 0060-pro.js |
| left3d | 1354 | 6 | — | 0060-pro.js |
| reviewApi | 1384 | 4 | — | 0060-pro.js |
| reviewRec | 1388 | 1 | — | 0060-pro.js |
| installTime | 1396 | 6 | — | 0060-pro.js |
| reviewWhy | 1403 | 22 | — | 0060-pro.js |
| reviewMoment | 1426 | 6 | — | 0060-pro.js |
| askReview | 1432 | 6 | — | 0060-pro.js |
| reviewNote | 1438 | 1 | — | 0060-pro.js |
| noteUse | 1444 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1449 | 9 | — | 0060-pro.js |
| reviewDone | 1459 | 7 | — | 0060-pro.js |
| decimalsOnly | 1473 | 1 | — | 0060-pro.js |
| optsFor | 1474 | 4 | — | 0060-pro.js |
| addNotes | 1481 | 4 | — | 0060-pro.js |
| exactBeside | 1488 | 4 | — | 0060-pro.js |
| plainerForms | 1492 | 17 | — | 0060-pro.js |
| engineOpts | 1509 | 7 | — | 0060-pro.js |
| timeLimit | 1539 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1557 | 14 | — | 0070-history.js |
| histLineCheck | 1597 | 16 | — | 0070-history.js |
| validAnsNo | 1613 | 1 | — | 0070-history.js |
| histNoOf | 1631 | 1 | — | 0070-history.js |
| numberLines | 1634 | 6 | histNo | 0070-history.js |
| ansSkip | 1649 | 1 | — | 0070-history.js |
| setAnsNos | 1658 | 4 | ansNos | 0070-history.js |
| ansOf | 1664 | 13 | — | 0070-history.js |
| ansFollowHistory | 1679 | 9 | — | 0070-history.js |
| ansOfNow | 1689 | 7 | — | 0070-history.js |
| keepAsAns | 1698 | 15 | — | 0070-history.js |
| ansNowIndex | 1714 | 6 | — | 0070-history.js |
| ansNowAt | 1721 | 6 | — | 0070-history.js |
| toAsk | 1742 | 1 | — | 0070-history.js |
| askUses | 1743 | 16 | — | 0070-history.js |
| saveHistoryNow | 1760 | 1 | — | 0070-history.js |
| trimHistory | 1763 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1822 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1828 | 1 | — | 0080-elements-1.js |
| histUser | 1829 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1830 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1856 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1871 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1882 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1904 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1910 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1929 | 1 | — | 0080-elements-1.js |
| pinchApply | 1932 | 9 | — | 0080-elements-1.js |
| freezeLong | 1945 | 9 | — | 0080-elements-1.js |
| thawLong | 1954 | 1 | — | 0080-elements-1.js |
| bindPinch | 1955 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2065 | 1 | — | 0080-elements-1.js |
| makeKey | 2104 | 45 | — | 0080-elements-1.js |
| bindPress | 2152 | 26 | — | 0080-elements-1.js |
| openVarPop | 2181 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2195 | 1 | — | 0080-elements-1.js |
| symPage | 2199 | 23 | — | 0080-elements-1.js |
| symFields | 2223 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2240 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2286 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2309 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2310 | 12 | — | 0080-elements-1.js |
| foldKeys | 2329 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2345 | 35 | — | 0080-elements-1.js |
| setPage | 2380 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2393 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2406 | 9 | — | 0080-elements-1.js |
| progOn | 2426 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2427 | 4 | — | 0080-elements-1.js |
| progType | 2432 | 7 | — | 0080-elements-1.js |
| progInt | 2440 | 5 | — | 0080-elements-1.js |
| progParts | 2445 | 11 | — | 0080-elements-1.js |
| progBand | 2457 | 10 | progEl | 0080-elements-1.js |
| progSave | 2467 | 1 | — | 0080-elements-1.js |
| rpnClean | 2483 | 10 | — | 0080-elements-1.js |
| rpnItem | 2494 | 8 | — | 0080-elements-1.js |
| rpnLine | 2503 | 1 | — | 0080-elements-1.js |
| rpnFill | 2505 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2512 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2519 | 1 | — | 0080-elements-1.js |
| rpnSave | 2521 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2522 | 1 | — | 0080-elements-1.js |
| rpnKey | 2526 | 7 | — | 0080-elements-1.js |
| rpnArg | 2536 | 14 | — | 0080-elements-1.js |
| rpnWork | 2553 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2563 | 1 | — | 0080-elements-1.js |
| rpnTake | 2564 | 15 | — | 0080-elements-1.js |
| rpnOp | 2579 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2604 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2615 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2626 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2632 | 7 | — | 0080-elements-1.js |
| rpnShown | 2643 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2656 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2687 | 6 | — | 0080-elements-1.js |
| progRefresh | 2694 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2699 | 37 | — | 0080-elements-1.js |
| offerUndo | 2745 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2750 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2768 | 8 | — | 0080-elements-1.js |
| tgt | 2780 | 1 | — | 0080-elements-1.js |
| targetChanged | 2781 | 1 | — | 0080-elements-1.js |
| boxSelected | 2783 | 1 | — | 0080-elements-1.js |
| insert | 2784 | 32 | — | 0080-elements-1.js |
| naturalKey | 2821 | 17 | — | 0080-elements-1.js |
| naturalMove | 2840 | 11 | — | 0080-elements-1.js |
| mlOn | 2858 | 1 | — | 0080-elements-1.js |
| mlSetup | 2869 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2898 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2900 | 1 | — | 0080-elements-1.js |
| mlFromField | 2903 | 12 | — | 0080-elements-1.js |
| mlChanged | 2916 | 12 | — | 0080-elements-1.js |
| mlWords | 2929 | 5 | — | 0080-elements-1.js |
| mlTeX | 2939 | 15 | — | 0080-elements-1.js |
| mlInsert | 2955 | 11 | — | 0080-elements-1.js |
| mlAction | 2967 | 9 | — | 0080-elements-1.js |
| action | 2976 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3066 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3184 | 14 | — | 0080-elements-1.js |
| autosize | 3198 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3220 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3227 | 15 | — | 0080-elements-1.js |
| revealX | 3242 | 15 | — | 0080-elements-1.js |
| focusExpr | 3257 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3275 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3315 | 1 | — | 0086-key-modes.js |
| kmParen | 3317 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3323 | 5 | — | 0086-key-modes.js |
| kmPlace | 3330 | 4 | — | 0086-key-modes.js |
| kmBuild | 3334 | 15 | — | 0086-key-modes.js |
| kmSet | 3349 | 4 | — | 0086-key-modes.js |
| kmSync | 3354 | 18 | — | 0086-key-modes.js |
| kmLeave | 3373 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3377 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3396 | 9 | — | 0090-elements-2.js |
| givenExpr | 3412 | 21 | — | 0090-elements-2.js |
| normalizeField | 3433 | 7 | — | 0090-elements-2.js |
| noteField | 3450 | 9 | — | 0090-elements-2.js |
| stepField | 3459 | 13 | — | 0090-elements-2.js |
| syncTyping | 3474 | 1 | — | 0090-elements-2.js |
| exprChanged | 3475 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3496 | 1 | — | 0090-elements-2.js |
| asRead | 3497 | 1 | — | 0090-elements-2.js |
| treeProblem | 3499 | 17 | — | 0090-elements-2.js |
| isOpen | 3517 | 1 | — | 0090-elements-2.js |
| updateMathView | 3521 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3551 | 8 | — | 0090-elements-2.js |
| mathMarks | 3562 | 9 | — | 0090-elements-2.js |
| naturalSource | 3574 | 8 | — | 0090-elements-2.js |
| revealAt | 3582 | 10 | — | 0090-elements-2.js |
| revealIn | 3593 | 5 | — | 0090-elements-2.js |
| inputNotes | 3630 | 74 | — | 0090-elements-2.js |
| withNotes | 3706 | 10 | — | 0090-elements-2.js |
| previewFor | 3718 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3743 | 9 | — | 0090-elements-2.js |
| previewRefs | 3755 | 9 | — | 0090-elements-2.js |
| runPreview | 3764 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3801 | 16 | — | 0090-elements-2.js |
| shownText | 3818 | 6 | — | 0090-elements-2.js |
| displayResult | 3824 | 6 | — | 0090-elements-2.js |
| copyResultText | 3832 | 5 | — | 0090-elements-2.js |
| latexOf | 3840 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3874 | 20 | — | 0090-elements-2.js |
| ungroupText | 3896 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3902 | 4 | — | 0090-elements-2.js |
| resultText | 3906 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3917 | 40 | — | 0090-elements-2.js |
| supText | 3970 | 1 | — | 0090-elements-2.js |
| topApprox | 3972 | 13 | — | 0090-elements-2.js |
| resultLines | 3986 | 7 | — | 0090-elements-2.js |
| hasUnits | 3994 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4000 | 7 | — | 0090-elements-2.js |
| numberNodes | 4010 | 41 | — | 0090-elements-2.js |
| plainInto | 4052 | 14 | — | 0090-elements-2.js |
| groupText | 4072 | 14 | — | 0090-elements-2.js |
| mathWords | 4090 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4154 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4185 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4222 | 7 | — | 0090-elements-2.js |
| showResult | 4229 | 20 | — | 0090-elements-2.js |
| showReply | 4249 | 1 | — | 0090-elements-2.js |
| fitLines | 4252 | 33 | — | 0090-elements-2.js |
| isMathWord | 4288 | 1 | — | 0090-elements-2.js |
| mathResult | 4291 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4431 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4432 | 6 | — | 0090-elements-2.js |
| localMessage | 4438 | 13 | — | 0090-elements-2.js |
| sayable | 4459 | 1 | — | 0090-elements-2.js |
| POLE | 4460 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4461 | 1 | — | 0090-elements-2.js |
| typedCall | 4463 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4467 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4478 | 1 | — | 0100-giac-1.js |
| casKind | 4482 | 4 | — | 0100-giac-1.js |
| lateReply | 4486 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4488 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4499 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4500 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4510 | 7 | — | 0100-giac-1.js |
| casHint | 4518 | 13 | — | 0100-giac-1.js |
| casLoad | 4534 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4538 | 9 | — | 0100-giac-1.js |
| casFailText | 4549 | 1 | — | 0100-giac-1.js |
| casPlain | 4556 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4557 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4562 | 6 | — | 0100-giac-1.js |
| casChecks | 4571 | 1 | — | 0100-giac-1.js |
| casSame | 4572 | 1 | — | 0100-giac-1.js |
| casClose | 4572 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4573 | 1 | — | 0100-giac-1.js |
| casCheck | 4573 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4580 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4610 | 21 | — | 0100-giac-1.js |
| casAngled | 4636 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4642 | 12 | — | 0100-giac-1.js |
| casSigned | 4657 | 9 | — | 0100-giac-1.js |
| casTry | 4667 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4813 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4836 | 64 | — | 0100-giac-1.js |
| whyNone | 4901 | 6 | — | 0100-giac-1.js |
| topArgs | 4908 | 10 | — | 0100-giac-1.js |
| orderNote | 4920 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4923 | 1 | — | 0100-giac-1.js |
| engineForm | 4924 | 1 | — | 0100-giac-1.js |
| exactAgain | 4935 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4946 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4984 | 15 | — | 0100-giac-1.js |
| quantityName | 4999 | 1 | — | 0100-giac-1.js |
| dimText | 5001 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5013 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5018 | 25 | — | 0100-giac-1.js |
| showPreview | 5051 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5063 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5064 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5065 | 36 | — | 0100-giac-1.js |
| inchHint | 5104 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5115 | 1 | — | 0100-giac-1.js |
| symbolNote | 5118 | 21 | — | 0100-giac-1.js |
| inchNote | 5139 | 11 | — | 0100-giac-1.js |
| cutMessage | 5151 | 6 | — | 0100-giac-1.js |
| commit | 5173 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5189 | 3 | — | 0100-giac-1.js |
| commitWork | 5192 | 265 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5472 | 1 | — | 0100-giac-1.js |
| keptStale | 5473 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5475 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5479 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5486 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5532 | 19 | — | 0100-giac-1.js |
| releaseKept | 5553 | 31 | kept | 0100-giac-1.js |
| keptCut | 5590 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5641 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5666 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5676 | 16 | — | 0100-giac-1.js |
| definitionMade | 5692 | 24 | — | 0100-giac-1.js |
| setInput | 5716 | 11 | — | 0100-giac-1.js |
| hasAns | 5733 | 1 | — | 0110-giac-2.js |
| ansResolved | 5734 | 14 | — | 0110-giac-2.js |
| ansAgain | 5753 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5777 | 7 | — | 0110-giac-2.js |
| announce | 5809 | 7 | — | 0110-giac-2.js |
| formBoxes | 5842 | 1 | — | 0110-giac-2.js |
| cfRow | 5844 | 1 | — | 0110-giac-2.js |
| cfCol | 5845 | 1 | — | 0110-giac-2.js |
| cfOp | 5846 | 1 | — | 0110-giac-2.js |
| cfBig | 5847 | 1 | — | 0110-giac-2.js |
| cfT | 5848 | 1 | — | 0110-giac-2.js |
| cfLbl | 5849 | 1 | — | 0110-giac-2.js |
| textWidth | 5949 | 1 | — | 0110-giac-2.js |
| cfTeX | 5951 | 1 | — | 0110-giac-2.js |
| renderTeX | 5952 | 4 | — | 0110-giac-2.js |
| scanBox | 5960 | 11 | — | 0110-giac-2.js |
| boxText | 5972 | 5 | — | 0110-giac-2.js |
| asUnknown | 5980 | 5 | — | 0110-giac-2.js |
| formUnknown | 5988 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5990 | 9 | — | 0110-giac-2.js |
| formVar | 6000 | 5 | — | 0110-giac-2.js |
| formValue | 6005 | 10 | — | 0110-giac-2.js |
| eqNames | 6016 | 4 | — | 0110-giac-2.js |
| countEq | 6020 | 1 | — | 0110-giac-2.js |
| formProblems | 6022 | 36 | — | 0110-giac-2.js |
| formMissing | 6059 | 9 | — | 0110-giac-2.js |
| openForm | 6069 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6192 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6254 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6278 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6328 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6332 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6367 | 7 | — | 0110-giac-2.js |
| showCellPos | 6374 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6379 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6407 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6417 | 1 | — | 0110-giac-2.js |
| buildEquations | 6418 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6452 | 2 | — | 0110-giac-2.js |
| removeEquation | 6454 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6465 | 6 | — | 0110-giac-2.js |
| eqSide | 6472 | 5 | — | 0110-giac-2.js |
| solveExpr | 6477 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6491 | 4 | — | 0110-giac-2.js |
| closeForm | 6495 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6507 | 4 | — | 0110-giac-2.js |
| focusBox | 6514 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6523 | 11 | — | 0110-giac-2.js |
| formEnter | 6537 | 17 | — | 0110-giac-2.js |
| formChanged | 6554 | 68 | — | 0110-giac-2.js |
| revealResult | 6626 | 14 | — | 0110-giac-2.js |
| formInsert | 6641 | 17 | — | 0110-giac-2.js |
| formCalculate | 6658 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6691 | 8 | — | 0110-giac-2.js |
| formRestore | 6699 | 8 | — | 0110-giac-2.js |
| formRemember | 6708 | 19 | — | 0110-giac-2.js |
| keepDraft | 6730 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6735 | 5 | — | 0110-giac-2.js |
| formStep | 6741 | 14 | — | 0110-giac-2.js |
| formClear | 6755 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6766 | 23 | — | 0110-giac-2.js |
| matrixCells | 6790 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6800 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6813 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6830 | 11 | — | 0110-giac-2.js |
| pasteValue | 6843 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6851 | 10 | — | 0110-giac-2.js |
| pastedValues | 6862 | 12 | — | 0110-giac-2.js |
| pasteText | 6876 | 6 | — | 0110-giac-2.js |
| clipApi | 6885 | 1 | — | 0110-giac-2.js |
| clipShow | 6888 | 4 | — | 0110-giac-2.js |
| clipLook | 6892 | 8 | — | 0110-giac-2.js |
| clipPaste | 6900 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6913 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6980 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6989 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7018 | 27 | — | 0110-giac-2.js |
| parseBlock | 7045 | 17 | — | 0110-giac-2.js |
| formPaste | 7062 | 42 | — | 0110-giac-2.js |
| splitTop | 7106 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7117 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7160 | 9 | — | 0110-giac-2.js |
| hasX | 7175 | 1 | — | 0110-giac-2.js |
| r6 | 7176 | 1 | — | 0110-giac-2.js |
| eqVars | 7177 | 4 | — | 0110-giac-2.js |
| formGraphable | 7181 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7201 | 12 | — | 0110-giac-2.js |
| around | 7213 | 1 | — | 0110-giac-2.js |
| pairText | 7214 | 1 | — | 0110-giac-2.js |
| formGraph | 7215 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7299 | 11 | — | 0120-giac-3.js |
| plotSystem | 7311 | 15 | — | 0120-giac-3.js |
| matrixRows | 7337 | 15 | — | 0120-giac-3.js |
| graphRoute | 7352 | 39 | — | 0120-giac-3.js |
| graphOf | 7391 | 23 | — | 0120-giac-3.js |
| graphLabel | 7415 | 2 | — | 0120-giac-3.js |
| plottable | 7422 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7431 | 1 | — | 0120-giac-3.js |
| beforeClose | 7433 | 4 | — | 0120-giac-3.js |
| selectBox | 7439 | 17 | — | 0120-giac-3.js |
| firstPart | 7458 | 1 | — | 0120-giac-3.js |
| referenceParts | 7472 | 1 | — | 0120-giac-3.js |
| referenceText | 7473 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7474 | 1 | — | 0120-giac-3.js |
| lineRefs | 7476 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7477 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7504 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7511 | 20 | — | 0120-giac-3.js |
| putAns | 7534 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7545 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7547 | 1 | — | 0120-giac-3.js |
| hasConstant | 7578 | 4 | — | 0120-giac-3.js |
| rowValue | 7583 | 9 | — | 0120-giac-3.js |
| insertText | 7595 | 1 | — | 0120-giac-3.js |
| wrapValue | 7596 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7599 | 7 | — | 0120-giac-3.js |
| roundHowText | 7607 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7613 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7619 | 1 | — | 0120-giac-3.js |
| sureZeros | 7624 | 5 | — | 0120-giac-3.js |
| farFrom | 7630 | 8 | — | 0120-giac-3.js |
| halfUlp | 7639 | 1 | — | 0120-giac-3.js |
| keptValue | 7647 | 8 | — | 0120-giac-3.js |
| applyUnc | 7657 | 1 | — | 0120-giac-3.js |
| settlePM | 7662 | 1 | — | 0120-giac-3.js |
| settleUnc | 7667 | 22 | — | 0120-giac-3.js |
| pmRight | 7706 | 1 | — | 0120-giac-3.js |
| lossKind | 7707 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7722 | 1 | — | 0120-giac-3.js |
| lossFound | 7726 | 18 | — | 0120-giac-3.js |
| settleLoss | 7746 | 35 | — | 0120-giac-3.js |
| lossPreview | 7783 | 6 | — | 0120-giac-3.js |
| decParts | 7791 | 1 | — | 0120-giac-3.js |
| sigDigits | 7793 | 1 | — | 0120-giac-3.js |
| roundSig | 7795 | 1 | — | 0120-giac-3.js |
| decAgree | 7797 | 1 | — | 0120-giac-3.js |
| curPrecision | 7799 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7803 | 1 | — | 0120-giac-3.js |
| ansBack | 7819 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7837 | 1 | — | 0120-giac-3.js |
| bigGet | 7843 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7846 | 1 | — | 0120-giac-3.js |
| bigTried | 7847 | 1 | — | 0120-giac-3.js |
| hpGet | 7848 | 1 | — | 0120-giac-3.js |
| selUnc | 7852 | 5 | — | 0120-giac-3.js |
| lineUsable | 7858 | 1 | — | 0120-giac-3.js |
| refApprox | 7860 | 6 | — | 0120-giac-3.js |
| refineRefs | 7870 | 36 | — | 0120-giac-3.js |
| askExact | 7912 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7920 | 10 | — | 0120-giac-3.js |
| knowSure | 7932 | 26 | — | 0120-giac-3.js |
| sureRefs | 7959 | 1 | — | 0120-giac-3.js |
| lineAgain | 7965 | 1 | — | 0120-giac-3.js |
| ungrouped | 7966 | 1 | — | 0120-giac-3.js |
| bigExact | 7967 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8008 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8020 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8026 | 4 | — | 0120-giac-3.js |
| insertResult | 8031 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8069 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8078 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8080 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8086 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8087 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8095 | 1 | — | 0120-giac-3.js |
| renderHistory | 8103 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8142 | 4 | — | 0120-giac-3.js |
| drawOlder | 8146 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8161 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8165 | 12 | — | 0120-giac-3.js |
| historyItem | 8178 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8241 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8267 | 16 | — | 0120-giac-3.js |
| oneItems | 8289 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8290 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8291 | 11 | — | 0120-giac-3.js |
| oneLines | 8302 | 14 | — | 0120-giac-3.js |
| edgeFade | 8318 | 6 | — | 0120-giac-3.js |
| fadeSel | 8328 | 1 | — | 0120-giac-3.js |
| fadesIn | 8329 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8342 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8351 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8381 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8432 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8433 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8441 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8476 | 1 | — | 0120-giac-3.js |
| historyMenu | 8477 | 93 | — | 0120-giac-3.js |
| functionOfX | 8573 | 8 | — | 0120-giac-3.js |
| outerParens | 8582 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8601 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8660 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8670 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8680 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8693 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8697 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8709 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8711 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8724 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8727 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8747 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8753 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8754 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8761 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8791 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8792 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8796 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8814 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8932 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8979 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9165 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9227 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9259 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9280 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10394 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10408 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10411 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10417 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10418 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10435 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10439 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10440 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10452 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10462 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10524 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10564 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10693 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10735 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10742 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10743 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10755 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10756 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10757 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10758 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10764 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10790 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10798 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10864 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10906 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10915 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10924 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10933 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10943 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10957 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10973 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10978 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10990 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10991 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10993 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10996 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11002 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11015 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11016 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11018 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11025 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11043 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11054 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11059 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11073 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11089 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11103 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11104 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11153 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11155 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11198 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11216 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11224 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11245 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11246 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11259 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11275 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11309 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11323 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11330 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11331 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11343 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11348 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11508 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11518 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11536 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11545 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11566 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11572 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11593 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11599 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11609 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11624 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11656 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11661 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11700 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11730 | 4 | — | 0150-a-line-of-the.js |
| layers | 11734 | 17 | — | 0150-a-line-of-the.js |
| panel | 11753 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11798 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11871 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11879 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11900 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11905 | 14 | — | 0160-examples.js |
| runStarter | 11919 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11929 | 1 | — | 0160-examples.js |
| useExample | 12071 | 5 | — | 0160-examples.js |
| openExamples | 12076 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12110 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12150 | 7 | — | 0170-catalogs.js |
| catName | 12194 | 1 | — | 0170-catalogs.js |
| openCatalog | 12313 | 73 | — | 0170-catalogs.js |
| localName | 12391 | 6 | — | 0170-catalogs.js |
| catalogRow | 12397 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12438 | 11 | — | 0170-catalogs.js |
| useItem | 12449 | 5 | — | 0170-catalogs.js |
| unitText | 12491 | 5 | — | 0170-catalogs.js |
| loadSugData | 12496 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12503 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12531 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12547 | 15 | — | 0170-catalogs.js |
| unitsIn | 12564 | 14 | — | 0170-catalogs.js |
| unitNote | 12578 | 1 | — | 0170-catalogs.js |
| conversionChips | 12613 | 13 | — | 0170-catalogs.js |
| nameChips | 12628 | 40 | — | 0170-catalogs.js |
| unitCategory | 12669 | 4 | — | 0170-catalogs.js |
| showSuggest | 12673 | 11 | — | 0170-catalogs.js |
| applySuggest | 12685 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12706 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12748 | 62 | — | 0170-catalogs.js |
| argContext | 12816 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12834 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12870 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12898 | 1 | — | 0180-plot.js |
| topParts | 12900 | 12 | — | 0180-plot.js |
| topEquals | 12913 | 9 | — | 0180-plot.js |
| polarText | 12923 | 1 | — | 0180-plot.js |
| lineItems | 12925 | 28 | — | 0180-plot.js |
| equal2dKey | 12957 | 1 | — | 0180-plot.js |
| equal2dFor | 12958 | 9 | — | 0180-plot.js |
| plotItems | 12967 | 7 | — | 0180-plot.js |
| itemDefines | 12977 | 1 | — | 0180-plot.js |
| boxKind | 12992 | 1 | — | 0180-plot.js |
| tRange | 12994 | 1 | — | 0180-plot.js |
| sampleCurve | 12996 | 27 | — | 0180-plot.js |
| marchCells | 13025 | 48 | — | 0180-plot.js |
| gridAxis | 13073 | 1 | — | 0180-plot.js |
| computeImplicit | 13075 | 50 | — | 0180-plot.js |
| implicitWindow | 13126 | 8 | — | 0180-plot.js |
| shownExpr | 13137 | 1 | — | 0180-plot.js |
| setItems | 13138 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13178 | 1 | — | 0190-sliders.js |
| sliderLetters | 13180 | 10 | — | 0190-sliders.js |
| withSliders | 13191 | 4 | — | 0190-sliders.js |
| sliderOf | 13198 | 9 | — | 0190-sliders.js |
| sliderSet | 13207 | 5 | — | 0190-sliders.js |
| sliderValues | 13212 | 5 | — | 0190-sliders.js |
| sliderShown | 13217 | 1 | — | 0190-sliders.js |
| sliderBox | 13220 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13348 | 22 | — | 0190-sliders.js |
| sliderGif | 13372 | 39 | — | 0190-sliders.js |
| frameWithBand | 13412 | 12 | — | 0190-sliders.js |
| closedCurve | 13426 | 6 | — | 0190-sliders.js |
| selfCrossings | 13438 | 35 | — | 0190-sliders.js |
| crossesItself | 13473 | 38 | — | 0190-sliders.js |
| overlapShare | 13514 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13550 | 1 | — | 0190-sliders.js |
| curveValue | 13551 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13567 | 23 | — | 0190-sliders.js |
| computeCurves | 13590 | 12 | — | 0190-sliders.js |
| curvesBox | 13603 | 8 | — | 0190-sliders.js |
| drawCurves | 13611 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13631 | 10 | — | 0190-sliders.js |
| openPlot | 13641 | 207 | — | 0190-sliders.js |
| openPlotWith | 13856 | 30 | — | 0190-sliders.js |
| askEngine | 13891 | 4 | — | 0190-sliders.js |
| askNumber | 13900 | 4 | — | 0190-sliders.js |
| askText | 13906 | 1 | — | 0190-sliders.js |
| withoutC | 13910 | 8 | — | 0190-sliders.js |
| applyPending | 13919 | 45 | — | 0190-sliders.js |
| compute | 13964 | 98 | — | 0190-sliders.js |
| autoView | 14062 | 50 | — | 0190-sliders.js |
| ctlRoom | 14113 | 4 | — | 0190-sliders.js |
| withoutRoom | 14118 | 5 | — | 0190-sliders.js |
| gifRoom | 14124 | 5 | — | 0190-sliders.js |
| niceStep | 14129 | 6 | — | 0190-sliders.js |
| fmt | 14136 | 7 | — | 0190-sliders.js |
| gridValues | 14145 | 8 | — | 0190-sliders.js |
| viewOk | 14154 | 4 | — | 0190-sliders.js |
| draw | 14158 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14269 | 27 | — | 0190-sliders.js |
| shortValue | 14298 | 10 | — | 0190-sliders.js |
| zoom | 14308 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14339 | 134 | — | 0190-sliders.js |
| showPoint | 14473 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14499 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14547 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14548 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14553 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14569 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14573 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14574 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14589 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14618 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14628 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14649 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14701 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14705 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14706 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14708 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14712 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14723 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14734 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14744 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14770 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14786 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14807 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14814 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14821 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14840 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14858 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14860 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14873 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14900 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14902 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14907 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14920 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14928 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14930 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14950 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14973 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14979 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14986 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15005 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15036 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15048 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15061 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15063 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15068 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15074 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15075 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15077 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15078 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15085 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15096 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15124 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15192 | 62 | — | 0230-area.js |
| syncAreaBox | 15255 | 8 | — | 0230-area.js |
| setAreaOpen | 15265 | 11 | — | 0230-area.js |
| revToggled | 15278 | 11 | — | 0230-area.js |
| revFailed | 15297 | 6 | — | 0230-area.js |
| revLit | 15303 | 1 | — | 0230-area.js |
| revTo3d | 15304 | 25 | — | 0230-area.js |
| revHint | 15331 | 13 | — | 0230-area.js |
| revReady | 15346 | 7 | — | 0230-area.js |
| buildShapes | 15357 | 27 | — | 0230-area.js |
| buildShapes2d | 15384 | 1 | — | 0230-area.js |
| drawShape2d | 15387 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15399 | 23 | — | 0230-area.js |
| areaG | 15422 | 1 | — | 0230-area.js |
| areaTyped | 15426 | 1 | — | 0230-area.js |
| areaPairChanged | 15427 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15499 | 16 | — | 0230-area.js |
| findCrossings | 15519 | 35 | — | 0230-area.js |
| crossingsOver | 15557 | 12 | — | 0230-area.js |
| niceNumber | 15571 | 14 | — | 0230-area.js |
| short | 15585 | 1 | — | 0230-area.js |
| splitRoots | 15587 | 8 | — | 0230-area.js |
| computeArea | 15598 | 11 | — | 0230-area.js |
| areaNotDrawn | 15610 | 10 | — | 0230-area.js |
| areaKey | 15621 | 4 | — | 0230-area.js |
| showAreaMode | 15625 | 7 | — | 0230-area.js |
| setAreaMode | 15632 | 11 | — | 0230-area.js |
| revealArea | 15644 | 9 | — | 0230-area.js |
| computeAreaOnly | 15654 | 75 | — | 0230-area.js |
| seriesY | 15731 | 11 | — | 0230-area.js |
| drawArea | 15742 | 88 | — | 0230-area.js |
| fmtK | 15831 | 5 | — | 0230-area.js |
| revState | 15837 | 4 | — | 0230-area.js |
| revUndoable | 15841 | 12 | — | 0230-area.js |
| revRestore | 15853 | 7 | — | 0230-area.js |
| revOpen | 15861 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15880 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15881 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15883 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15888 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15900 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15903 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15918 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15952 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15959 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15967 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15988 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15998 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16002 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16057 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16059 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16197 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16224 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16307 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16453 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16485 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16498 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16514 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16515 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16517 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16529 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16542 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16549 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16553 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16564 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16770 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16787 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16952 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16970 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16973 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16997 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17017 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17024 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17049 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17062 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17128 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17241 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17276 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17289 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17319 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17341 | 1 | — | 0260-volume.js |
| shapeTo3d | 17343 | 7 | — | 0260-volume.js |
| buildVolume3d | 17350 | 143 | — | 0260-volume.js |
| volumeAuto | 17495 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17507 | 6 | — | 0260-volume.js |
| drawSphere | 17515 | 26 | — | 0260-volume.js |
| clearVolume | 17542 | 8 | — | 0260-volume.js |
| setVolumeShade | 17552 | 15 | — | 0260-volume.js |
| solidNow | 17575 | 7 | — | 0260-volume.js |
| showSolidValues | 17582 | 17 | — | 0260-volume.js |
| solidRefresh | 17600 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17605 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17612 | 30 | — | 0260-volume.js |
| volumeSetup | 17643 | 10 | — | 0260-volume.js |
| realRegion | 17663 | 10 | — | 0260-volume.js |
| findRealRegion | 17673 | 58 | — | 0260-volume.js |
| signChanges | 17732 | 9 | — | 0260-volume.js |
| polar | 17741 | 1 | — | 0260-volume.js |
| regionExpr | 17744 | 6 | — | 0260-volume.js |
| regionNumeric | 17752 | 10 | — | 0260-volume.js |
| regionDigits | 17763 | 1 | — | 0260-volume.js |
| regionExact | 17769 | 1 | — | 0260-volume.js |
| regionIntegral | 17772 | 9 | — | 0260-volume.js |
| aboutValue | 17782 | 1 | — | 0260-volume.js |
| computeVolume | 17785 | 32 | — | 0260-volume.js |
| encOffer | 17820 | 9 | — | 0260-volume.js |
| computeSurface | 17831 | 64 | — | 0260-volume.js |
| encD | 17918 | 1 | — | 0260-volume.js |
| encGrid | 17920 | 5 | — | 0260-volume.js |
| encParts | 17926 | 22 | — | 0260-volume.js |
| encEdge | 17950 | 14 | — | 0260-volume.js |
| nearSimples | 17965 | 12 | — | 0260-volume.js |
| nearSimple | 17977 | 1 | — | 0260-volume.js |
| shiftSq | 17979 | 1 | — | 0260-volume.js |
| encValues | 17981 | 1 | — | 0260-volume.js |
| encRound | 17983 | 39 | — | 0260-volume.js |
| encRect | 18024 | 33 | — | 0260-volume.js |
| encSum | 18059 | 28 | — | 0260-volume.js |
| encNumeric | 18089 | 6 | — | 0260-volume.js |
| encText | 18096 | 12 | — | 0260-volume.js |
| encExpr | 18110 | 13 | — | 0260-volume.js |
| encIntegral | 18125 | 20 | — | 0260-volume.js |
| encRegion | 18148 | 34 | — | 0260-volume.js |
| computeEnclosed | 18183 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18273 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18274 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18287 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18299 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18320 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18322 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18422 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18495 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18512 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18512 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18514 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18521 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18536 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18544 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18550 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18584 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18594 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18606 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18690 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18696 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18705 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18777 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18779 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18788 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18813 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18844 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18910 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18930 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18943 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18954 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18955 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18961 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19011 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19012 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19018 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19042 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19051 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19082 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19089 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19092 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19099 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19117 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19121 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19145 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19152 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19157 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19158 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19342 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19355 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19405 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19413 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19429 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19463 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19481 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19482 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19489 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19495 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19507 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19512 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19527 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19546 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19567 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19617 | 10 | — | 0290-3d-plot-1.js |
| labText | 19628 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19631 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19632 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19643 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19658 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19663 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19682 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19697 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19726 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19728 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19730 | 1 | — | 0290-3d-plot-1.js |
| digits | 19732 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19742 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19746 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19753 | 29 | — | 0290-3d-plot-1.js |
| digText | 19783 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19792 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19794 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19796 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19800 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19812 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19892 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19901 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19917 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19924 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20097 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20124 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20153 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20174 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20186 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20199 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20212 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20270 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20273 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20302 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20380 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20411 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20452 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20497 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20504 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20510 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20519 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20524 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20530 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20531 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20532 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20536 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20537 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20538 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20546 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20598 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20622 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20679 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20709 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20740 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20764 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20771 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20826 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20833 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21044 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21063 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21106 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21109 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21110 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21112 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21116 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21122 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21237 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21286 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21306 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21441 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21454 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21511 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21632 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21797 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21840 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22040 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22061 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22063 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22074 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22093 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22124 | 1 | — | 0310-3d-plot-3.js |
| pp | 22126 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22129 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22136 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22146 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22153 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22191 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22231 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22239 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22246 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22276 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22278 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22285 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22302 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22316 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22391 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22506 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22576 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22605 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22658 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22683 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22742 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22754 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23006 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23010 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23793 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23806 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23827 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23858 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24078 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24079 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24081 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24090 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24091 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24093 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24096 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24097 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24103 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24114 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24115 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24128 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24161 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24175 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24195 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24218 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24242 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24263 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24278 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24298 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24324 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24334 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24358 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24371 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24397 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24934 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24940 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24942 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24961 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25019 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25023 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25029 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25037 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25049 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25255 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25258 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25261 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25262 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25263 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25289 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25296 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25308 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25317 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25337 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25360 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25366 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25370 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25389 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25427 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25471 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25505 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25507 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25508 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25514 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25516 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25528 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25541 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25553 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25564 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25583 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25596 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25618 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25625 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25637 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25642 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25687 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25715 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25730 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25767 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25835 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26055 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26080 | 14 | — | 0380-user-definitions.js |
| noteNames | 26095 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26114 | 8 | — | 0380-user-definitions.js |
| noArgument | 26123 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26124 | 27 | — | 0380-user-definitions.js |
| renameDef | 26155 | 9 | — | 0380-user-definitions.js |
| defsNow | 26165 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26171 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26187 | 1 | — | 0380-user-definitions.js |
| openDefs | 26188 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26334 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26342 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26361 | 9 | — | 0390-exchange-rates.js |
| openRates | 26370 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26404 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26414 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26415 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26424 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26435 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26445 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26489 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26510 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26522 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26535 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26548 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26549 | 28 | — | 0400-history-search-selection.js |
| selKey | 26582 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26583 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26607 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26632 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26640 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26669 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26677 | 12 | — | 0400-history-search-selection.js |
| selMore | 26689 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26762 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26767 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26779 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26780 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26796 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26805 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26830 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26855 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26869 | 7 | — | 0410-memory-keys.js |
| showMemory | 26876 | 10 | — | 0410-memory-keys.js |
| memOp | 26892 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26909 | 3 | — | 0410-memory-keys.js |
| memAdd | 26912 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26971 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26976 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26993 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27003 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27009 | 5 | — | 0420-what-is-new.js |
| closeNews | 27016 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27017 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27068 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27091 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27092 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27095 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27106 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27108 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27137 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27147 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27152 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27161 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27211 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27213 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27229 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27238 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27247 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27265 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27287 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27305 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27314 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27331 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27334 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27340 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27349 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27359 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27370 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27394 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27415 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27416 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27430 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27436 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27442 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27457 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27561 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27568 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27596 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27602 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27611 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27618 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27625 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27627 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27633 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27638 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27643 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27644 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27645 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27654 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27659 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27670 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27677 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27701 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27704 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27721 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27752 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27759 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27762 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27765 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27769 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27780 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27799 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28018 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28036 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28038 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28046 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28049 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28058 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28065 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28072 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28100 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28101 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28105 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28117 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28131 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28193 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28226 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28314 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28327 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28360 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28424 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28426 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28464 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28471 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28473 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28474 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28476 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28476 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28478 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28480 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28483 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28487 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28487 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28489 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28490 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28491 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28493 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28495 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28508 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28512 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28513 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28517 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28576 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28586 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28596 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28694 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28768 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28817 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28891 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28931 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28937 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28995 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29002 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29004 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29024 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29025 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29026 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29028 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29031 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29032 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29078 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29093 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29097 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29103 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29109 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29155 | 1 | — | 0450-conversion.js |
| fuelFrom | 29156 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29159 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29178 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29180 | 5 | — | 0460-statistics-1.js |
| statNum | 29186 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29201 | 5 | — | 0460-statistics-1.js |
| statVal | 29210 | 4 | — | 0460-statistics-1.js |
| statPlain | 29222 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29233 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29245 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29257 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29270 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29277 | 4 | — | 0460-statistics-1.js |
| statMedian | 29287 | 1 | — | 0460-statistics-1.js |
| statSum | 29291 | 5 | — | 0460-statistics-1.js |
| statOne | 29297 | 17 | — | 0460-statistics-1.js |
| allSame | 29317 | 1 | — | 0460-statistics-1.js |
| statLine | 29320 | 17 | — | 0460-statistics-1.js |
| statR2 | 29339 | 10 | — | 0460-statistics-1.js |
| statModels | 29350 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29467 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29480 | 21 | — | 0460-statistics-1.js |
| slipKey | 29529 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29531 | 155 | — | 0460-statistics-1.js |
| importDecode | 29701 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29718 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29739 | 7 | — | 0460-statistics-1.js |
| importParse | 29747 | 33 | — | 0460-statistics-1.js |
| importFailText | 29780 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29791 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29806 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29881 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29905 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29911 | 2 | — | 0460-statistics-1.js |
| noteWord | 29915 | 1 | — | 0460-statistics-1.js |
| noteUses | 29917 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29931 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30605 | 9 | — | 0460-statistics-1.js |
| DISTS | 30615 | 7 | — | 0460-statistics-1.js |
| distCheck | 30624 | 7 | — | 0460-statistics-1.js |
| distPdf | 30632 | 14 | — | 0460-statistics-1.js |
| distMoments | 30667 | 7 | — | 0470-statistics-2.js |
| distRange | 30674 | 8 | — | 0470-statistics-2.js |
| distExpr | 30688 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30705 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30748 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30776 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30792 | 8 | — | 0470-statistics-2.js |
| tickNum | 30800 | 1 | — | 0470-statistics-2.js |
| binStep | 30804 | 10 | — | 0470-statistics-2.js |
| statPoly | 30815 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30836 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30838 | 1 | — | 0470-statistics-2.js |
| statsNow | 30844 | 1 | — | 0470-statistics-2.js |
| statsWith | 30851 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30863 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30886 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30900 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31638 | 5 | — | 0470-statistics-2.js |
| convertPane | 31645 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31652 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32064 | 1 | — | 0480-tools-1.js |
| toolMatches | 32065 | 6 | — | 0480-tools-1.js |
| toolTexts | 32076 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32089 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32098 | 4 | — | 0480-tools-1.js |
| toolMoment | 32107 | 1 | — | 0480-tools-1.js |
| toolCopy | 32108 | 1 | — | 0480-tools-1.js |
| toolKeep | 32109 | 1 | — | 0480-tools-1.js |
| toolMemo | 32111 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32112 | 1 | — | 0480-tools-1.js |
| itApi | 32113 | 8 | — | 0480-tools-1.js |
| loadCAD | 32122 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32128 | 4 | — | 0480-tools-1.js |
| cadApi | 32132 | 12 | — | 0480-tools-1.js |
| openCAD | 32144 | 4 | — | 0480-tools-1.js |
| pickCad | 32150 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32175 | 8 | — | 0480-tools-1.js |
| cadArrived | 32183 | 26 | — | 0480-tools-1.js |
| loadAR | 32210 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32213 | 4 | — | 0480-tools-1.js |
| arApi | 32219 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32226 | 3 | — | 0480-tools-1.js |
| loadTech | 32232 | 4 | — | 0480-tools-1.js |
| jsonOf | 32236 | 1 | — | 0480-tools-1.js |
| techApi | 32237 | 23 | — | 0480-tools-1.js |
| openTech | 32260 | 3 | — | 0480-tools-1.js |
| addToolLine | 32265 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32279 | 1 | — | 0480-tools-1.js |
| itKindOf | 32284 | 15 | — | 0480-tools-1.js |
| itWork | 32299 | 4 | — | 0480-tools-1.js |
| itPreview | 32304 | 8 | — | 0480-tools-1.js |
| itCommit | 32313 | 8 | — | 0480-tools-1.js |
| updateItBand | 32324 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32340 | 3 | — | 0480-tools-1.js |
| useTool | 32343 | 11 | — | 0480-tools-1.js |
| toolRow | 32354 | 5 | — | 0480-tools-1.js |
| openTools | 32359 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32425 | 2 | — | 0480-tools-1.js |
| PV | 32428 | 23 | — | 0480-tools-1.js |
| PHYS | 32453 | 144 | — | 0480-tools-1.js |
| sigDigits | 32598 | 8 | — | 0480-tools-1.js |
| sigRound | 32608 | 13 | — | 0480-tools-1.js |
| unitShow | 32622 | 1 | — | 0480-tools-1.js |
| supNum | 32623 | 1 | — | 0480-tools-1.js |
| unitDim | 32626 | 8 | — | 0480-tools-1.js |
| ownPut | 32636 | 7 | — | 0480-tools-1.js |
| closedExpr | 32646 | 1 | — | 0480-tools-1.js |
| physValue | 32647 | 15 | — | 0480-tools-1.js |
| physParse | 32663 | 6 | — | 0480-tools-1.js |
| physSolve | 32670 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32711 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32908 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32909 | 1 | — | 0480-tools-1.js |
| prRng | 32912 | 5 | — | 0480-tools-1.js |
| prGcd | 32917 | 1 | — | 0480-tools-1.js |
| prQ | 32918 | 1 | — | 0480-tools-1.js |
| prQtext | 32919 | 1 | — | 0480-tools-1.js |
| prPoly | 32922 | 9 | — | 0480-tools-1.js |
| prMake | 32932 | 75 | — | 0480-tools-1.js |
| prSteps | 33008 | 1 | — | 0480-tools-1.js |
| prAsk | 33009 | 6 | — | 0480-tools-1.js |
| prAnswer | 33016 | 8 | — | 0480-tools-1.js |
| prParts | 33025 | 7 | — | 0480-tools-1.js |
| prJudge | 33033 | 23 | — | 0480-tools-1.js |
| prHint | 33057 | 11 | — | 0480-tools-1.js |
| prRedo | 33068 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33069 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33070 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33074 | 2 | — | 0480-tools-1.js |
| prIsIT | 33076 | 1 | — | 0480-tools-1.js |
| prSub | 33077 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33078 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33079 | 76 | — | 0480-tools-1.js |
| prAskIT | 33155 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33181 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33193 | 18 | — | 0480-tools-1.js |
| prHintIT | 33212 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33240 | 32 | — | 0480-tools-1.js |
| itGoName | 33388 | 6 | — | 0490-tools-2.js |
| itGo | 33394 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33399 | 23 | — | 0490-tools-2.js |
| openITIndex | 33422 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33436 | 13 | — | 0490-tools-2.js |
| prPrint | 33449 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33459 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33569 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33653 | 1 | — | 0490-tools-2.js |
| cardOf | 33662 | 1 | — | 0490-tools-2.js |
| levelName | 33663 | 1 | — | 0490-tools-2.js |
| openLearn | 33664 | 30 | — | 0490-tools-2.js |
| cardGraph | 33695 | 34 | — | 0490-tools-2.js |
| cardExample | 33733 | 18 | — | 0490-tools-2.js |
| cardSection | 33751 | 1 | — | 0490-tools-2.js |
| symLearned | 33768 | 1 | — | 0490-tools-2.js |
| symDictInto | 33769 | 26 | — | 0490-tools-2.js |
| symExample | 33799 | 7 | — | 0490-tools-2.js |
| symSlider | 33807 | 25 | — | 0490-tools-2.js |
| openSymCard | 33833 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33860 | 33 | — | 0490-tools-2.js |
| openCard | 33894 | 34 | — | 0490-tools-2.js |
| autoArgs | 33929 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33939 | 27 | — | 0490-tools-2.js |
| keyWhere | 33970 | 8 | — | 0490-tools-2.js |
| howShown | 33978 | 1 | — | 0490-tools-2.js |
| howGo | 33979 | 1 | — | 0490-tools-2.js |
| howRow | 33980 | 9 | — | 0490-tools-2.js |
| cardForLine | 33990 | 24 | — | 0490-tools-2.js |
| cardKeys | 34015 | 1 | — | 0490-tools-2.js |
| cardHow | 34020 | 7 | — | 0490-tools-2.js |
| lsE | 34028 | 1 | — | 0490-tools-2.js |
| lsS | 34029 | 1 | — | 0490-tools-2.js |
| ownText | 34031 | 1 | — | 0490-tools-2.js |
| lessonFill | 34042 | 10 | — | 0490-tools-2.js |
| prHow | 34054 | 1 | — | 0490-tools-2.js |
| unitSheet | 34057 | 10 | — | 0490-tools-2.js |
| newestLine | 34070 | 1 | — | 0490-tools-2.js |
| openToolId | 34071 | 1 | — | 0490-tools-2.js |
| open3dTry | 34072 | 7 | — | 0490-tools-2.js |
| needLine | 34079 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34080 | 36 | — | 0490-tools-2.js |
| openAppCard | 34116 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34135 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34140 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34148 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34160 | 8 | — | 0500-lists.js |
| openLists | 34168 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34178 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34245 | 2 | — | 0510-result-actions.js |
| copyActs | 34247 | 1 | — | 0510-result-actions.js |
| valueSheet | 34248 | 6 | — | 0510-result-actions.js |
| resultSheet | 34262 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34275 | 7 | — | 0510-result-actions.js |
| keepResult | 34289 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34463 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34671 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34711 | 1 | — | 0520-settings.js |
| updateChips | 34712 | 14 | — | 0520-settings.js |
| fitBar | 34732 | 8 | — | 0520-settings.js |
| fitEntry | 34754 | 12 | — | 0520-settings.js |
| fieldInSight | 34767 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34777 | 10 | — | 0520-settings.js |
| precisionSheet | 34788 | 14 | — | 0520-settings.js |
| cycle | 34802 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34828 | 5 | — | 0530-about.js |
| shareApp | 34834 | 6 | — | 0530-about.js |
| sendFeedback | 34842 | 9 | — | 0530-about.js |
| openAbout | 34851 | 51 | — | 0530-about.js |
| loadLicenses | 34903 | 10 | — | 0530-about.js |
| openLicenses | 34913 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34943 | 1 | — | 0540-pro.js |
| proPrompt | 34949 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34986 | 5 | — | 0540-pro.js |
| openTerms | 34994 | 1 | — | 0540-pro.js |
| cautionLine | 35000 | 4 | — | 0540-pro.js |
| joinSentences | 35005 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35010 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35022 | 1 | — | 0540-pro.js |
| PRO_LINE | 35024 | 24 | — | 0540-pro.js |
| PRO_INFO | 35049 | 32 | — | 0540-pro.js |
| proFeatures | 35085 | 7 | — | 0540-pro.js |
| proIco | 35115 | 6 | — | 0540-pro.js |
| freeFeatures | 35122 | 6 | — | 0540-pro.js |
| openPro | 35128 | 7 | — | 0540-pro.js |
| proStrip | 35139 | 18 | — | 0540-pro.js |
| fillPro | 35157 | 78 | — | 0540-pro.js |
| buyPro | 35235 | 4 | — | 0540-pro.js |
| restorePro | 35239 | 5 | — | 0540-pro.js |
| proChanged | 35245 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35261 | 30 | — | 0550-export.js |
| plainNumber | 35296 | 4 | — | 0550-export.js |
| clearHistImport | 35308 | 4 | histImport | 0550-export.js |
| importHistory | 35312 | 6 | histImport | 0550-export.js |
| csvContext | 35333 | 6 | — | 0550-export.js |
| readContext | 35339 | 13 | — | 0550-export.js |
| mapSnapshot | 35352 | 1 | — | 0550-export.js |
| fitFormOk | 35357 | 1 | — | 0550-export.js |
| histArith | 35358 | 1 | — | 0550-export.js |
| histValueOk | 35359 | 1 | — | 0550-export.js |
| saysExact | 35362 | 1 | — | 0550-export.js |
| keptValueOk | 35363 | 1 | — | 0550-export.js |
| histDec | 35371 | 1 | — | 0550-export.js |
| histKindCell | 35379 | 1 | — | 0550-export.js |
| histValueCell | 35386 | 1 | — | 0550-export.js |
| histSolFits | 35389 | 9 | — | 0550-export.js |
| histValueFits | 35401 | 21 | — | 0550-export.js |
| histToolFromFile | 35426 | 15 | — | 0550-export.js |
| exprForm | 35445 | 1 | — | 0550-export.js |
| histKeyExpr | 35446 | 1 | — | 0550-export.js |
| histFromComma | 35448 | 7 | — | 0550-export.js |
| histFromFile | 35459 | 6 | — | 0550-export.js |
| histExprFromFile | 35468 | 4 | — | 0550-export.js |
| histMinute | 35474 | 1 | — | 0550-export.js |
| histFileSame | 35487 | 23 | — | 0550-export.js |
| histAnswerKey | 35513 | 6 | — | 0550-export.js |
| histSameLine | 35522 | 2 | — | 0550-export.js |
| renumberRead | 35528 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35543 | 6 | — | 0550-export.js |
| parseHistoryFile | 35550 | 92 | — | 0550-export.js |
| histCsvKey | 35667 | 1 | — | 0550-export.js |
| readHistoryFile | 35676 | 85 | histPinned | 0550-export.js |
| historyFileText | 35765 | 1 | — | 0550-export.js |
| exportHistory | 35768 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35799 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35804 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35812 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35822 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35828 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35837 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35855 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35885 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35908 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35915 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35950 | 7 | — | 0570-back-pause.js |
| resetKeys | 35961 | 5 | — | 0570-back-pause.js |
| resetSheet | 35966 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35991 | 12 | — | 0570-back-pause.js |
| undoReady | 36005 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36009 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36011 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36014 | 7 | — | 0570-back-pause.js |
| resetAll | 36021 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36051 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36060 | 23 | — | 0570-back-pause.js |
| defsOf | 36083 | 1 | — | 0570-back-pause.js |
| namesGone | 36085 | 10 | — | 0570-back-pause.js |
| putBackLater | 36098 | 7 | — | 0570-back-pause.js |
| lostSheet | 36107 | 10 | — | 0570-back-pause.js |
| resetUndo | 36117 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36178 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36187 | 4 | — | 0570-back-pause.js |
| plainObj | 36191 | 1 | — | 0570-back-pause.js |
| keptInner | 36193 | 1 | — | 0570-back-pause.js |
| nameOk | 36195 | 1 | — | 0570-back-pause.js |
| textOk | 36196 | 1 | — | 0570-back-pause.js |
| defVarOk | 36197 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36198 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36201 | 2 | — | 0570-back-pause.js |
| backupValue | 36204 | 57 | — | 0570-back-pause.js |
| backupCheck | 36264 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36313 | 4 | — | 0570-back-pause.js |
| utf8Size | 36338 | 10 | — | 0570-back-pause.js |
| megabytes | 36348 | 1 | — | 0570-back-pause.js |
| groupedInt | 36349 | 1 | — | 0570-back-pause.js |
| backupOver | 36351 | 35 | — | 0570-back-pause.js |
| backupData | 36387 | 24 | — | 0570-back-pause.js |
| backupExport | 36411 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36448 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36462 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36480 | 13 | — | 0570-back-pause.js |
| backupArrived | 36494 | 7 | — | 0570-back-pause.js |
| backupSheet | 36502 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36532 | 1 | — | 0570-back-pause.js |
| defineEach | 36534 | 13 | — | 0570-back-pause.js |
| backupApply | 36547 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36598 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36599 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36632 | 3 | — | 0580-boot.js |
| activeSkin | 36635 | 1 | — | 0580-boot.js |
| skinFace | 36637 | 6 | — | 0580-boot.js |
| openSettingAt | 36644 | 8 | — | 0580-boot.js |
| openThemes | 36653 | 5 | — | 0580-boot.js |
| closeSkinTip | 36663 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36664 | 21 | skinTip | 0580-boot.js |
| tellBars | 36688 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36698 | 7 | — | 0580-boot.js |
| addKeyHint | 36706 | 4 | — | 0580-boot.js |
| syncKeyHints | 36710 | 6 | — | 0580-boot.js |
| fitKeyHints | 36718 | 13 | — | 0580-boot.js |
| applyTheme | 36732 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36763 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36787 | 20 | — | 0580-boot.js |
| chooseLanguage | 36810 | 5 | — | 0580-boot.js |
| langAutoLabel | 36816 | 5 | — | 0580-boot.js |
| langAutoNote | 36821 | 1 | — | 0580-boot.js |
| setLanguage | 36822 | 25 | — | 0580-boot.js |
| boot | 36871 | 29 | — | 0580-boot.js |
| startupMark | 36905 | 8 | — | 0580-boot.js |
| startEngine | 36913 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
