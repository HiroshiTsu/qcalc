# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,024、ページの関数の一番上の関数 1,654、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23064 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30954 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29985 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24451 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5173 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22808 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25889 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27853 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34517 | 208 | settings | 0520-settings.js |
| buildConverter | 31706 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13622 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16542 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25103 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21894 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32765 | 189 | tools | 0480-tools-1.js |
| openWhole | 8960 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19211 | 184 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20887 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19978 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16765 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21686 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11329 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29585 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26242 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32507 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16285 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17328 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4648 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16037 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14317 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11497 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1788 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2779 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28087 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1632 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10690 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1795 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2284 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2520 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26414 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8083 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2744 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26542 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29858 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1792 | 48 | 2 | keepLine, releaseKept |
| histSel | 1770 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1797 | 7 | 2 | liveCell, liveCellOff |
| page | 2079 | 7 | 2 | setPage, settingsChanged |
| sugData | 12446 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1772 | 5 | 2 | memAdd, memOp |
| backupTip | 36651 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1770 | 4 | 2 | closeNews, showNews |
| fromBand | 1798 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5139 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5139 | 3 | 2 | commit, commitWork |
| skinTip | 36716 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1770 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1797 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1868 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1796 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5139 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11880 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12446 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35359 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3424 | 11 | 1 | startEngine |
| ansNos | 1650 | 10 | 1 | setAnsNos |
| PRO | 1198 | 6 | 1 | proChanged |
| keysFolded | 2328 | 6 | 1 | foldKeys |
| dualKeys | 2284 | 5 | 1 | applyDualKeys |
| histTouching | 1811 | 4 | 1 | histTouchEnd |
| rpnKeys | 2239 | 4 | 1 | buildKeypad |
| digitsSeen | 27291 | 4 | 1 | digitsMark |
| histReveal | 1801 | 3 | 1 | revealHistLine |
| pinch | 1928 | 3 | 1 | bindPinch |
| engineName | 34872 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1796 | 2 | 1 | showPreview |
| progEl | 2456 | 2 | 1 | progBand |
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
| KM_NAMES | 3317 | 1 | — | 0086-key-modes.js |
| kmParen | 3319 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3325 | 5 | — | 0086-key-modes.js |
| kmBuild | 3330 | 11 | — | 0086-key-modes.js |
| kmTitle | 3341 | 1 | — | 0086-key-modes.js |
| kmChoose | 3342 | 5 | — | 0086-key-modes.js |
| kmSet | 3347 | 4 | — | 0086-key-modes.js |
| kmSync | 3352 | 22 | — | 0086-key-modes.js |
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
| openPlot | 13622 | 204 | — | 0190-sliders.js |
| openPlotWith | 13834 | 30 | — | 0190-sliders.js |
| askEngine | 13869 | 4 | — | 0190-sliders.js |
| askNumber | 13878 | 4 | — | 0190-sliders.js |
| askText | 13884 | 1 | — | 0190-sliders.js |
| withoutC | 13888 | 8 | — | 0190-sliders.js |
| applyPending | 13897 | 45 | — | 0190-sliders.js |
| compute | 13942 | 98 | — | 0190-sliders.js |
| autoView | 14040 | 50 | — | 0190-sliders.js |
| ctlRoom | 14091 | 4 | — | 0190-sliders.js |
| withoutRoom | 14096 | 5 | — | 0190-sliders.js |
| gifRoom | 14102 | 5 | — | 0190-sliders.js |
| niceStep | 14107 | 6 | — | 0190-sliders.js |
| fmt | 14114 | 7 | — | 0190-sliders.js |
| gridValues | 14123 | 8 | — | 0190-sliders.js |
| viewOk | 14132 | 4 | — | 0190-sliders.js |
| draw | 14136 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14247 | 27 | — | 0190-sliders.js |
| shortValue | 14276 | 10 | — | 0190-sliders.js |
| zoom | 14286 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14317 | 134 | — | 0190-sliders.js |
| showPoint | 14451 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14477 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14525 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14526 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14531 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14547 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14551 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14552 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14567 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14596 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14606 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14627 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14679 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14683 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14684 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14686 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14690 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14701 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14712 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14722 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14748 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14764 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14785 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14792 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14799 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14818 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14836 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14838 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14851 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14878 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14880 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14885 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14898 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14906 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14908 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14928 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14951 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14957 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14964 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14983 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15014 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15026 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15039 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15041 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15046 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15052 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15053 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15055 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15056 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15063 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15074 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15102 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15170 | 62 | — | 0230-area.js |
| syncAreaBox | 15233 | 8 | — | 0230-area.js |
| setAreaOpen | 15243 | 11 | — | 0230-area.js |
| revToggled | 15256 | 11 | — | 0230-area.js |
| revFailed | 15275 | 6 | — | 0230-area.js |
| revLit | 15281 | 1 | — | 0230-area.js |
| revTo3d | 15282 | 25 | — | 0230-area.js |
| revHint | 15309 | 13 | — | 0230-area.js |
| revReady | 15324 | 7 | — | 0230-area.js |
| buildShapes | 15335 | 27 | — | 0230-area.js |
| buildShapes2d | 15362 | 1 | — | 0230-area.js |
| drawShape2d | 15365 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15377 | 23 | — | 0230-area.js |
| areaG | 15400 | 1 | — | 0230-area.js |
| areaTyped | 15404 | 1 | — | 0230-area.js |
| areaPairChanged | 15405 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15477 | 16 | — | 0230-area.js |
| findCrossings | 15497 | 35 | — | 0230-area.js |
| crossingsOver | 15535 | 12 | — | 0230-area.js |
| niceNumber | 15549 | 14 | — | 0230-area.js |
| short | 15563 | 1 | — | 0230-area.js |
| splitRoots | 15565 | 8 | — | 0230-area.js |
| computeArea | 15576 | 11 | — | 0230-area.js |
| areaNotDrawn | 15588 | 10 | — | 0230-area.js |
| areaKey | 15599 | 4 | — | 0230-area.js |
| showAreaMode | 15603 | 7 | — | 0230-area.js |
| setAreaMode | 15610 | 11 | — | 0230-area.js |
| revealArea | 15622 | 9 | — | 0230-area.js |
| computeAreaOnly | 15632 | 75 | — | 0230-area.js |
| seriesY | 15709 | 11 | — | 0230-area.js |
| drawArea | 15720 | 88 | — | 0230-area.js |
| fmtK | 15809 | 5 | — | 0230-area.js |
| revState | 15815 | 4 | — | 0230-area.js |
| revUndoable | 15819 | 12 | — | 0230-area.js |
| revRestore | 15831 | 7 | — | 0230-area.js |
| revOpen | 15839 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15858 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15859 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15861 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15866 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15878 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15881 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15896 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15930 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15937 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15945 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15966 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15976 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15980 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16035 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16037 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16175 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16202 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16285 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16431 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16463 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16476 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16492 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16493 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16495 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16507 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16520 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16527 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16531 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16542 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16748 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16765 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16930 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16948 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16951 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16975 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16995 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17002 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17027 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17040 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17106 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17219 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17254 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17267 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17297 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17319 | 1 | — | 0260-volume.js |
| shapeTo3d | 17321 | 7 | — | 0260-volume.js |
| buildVolume3d | 17328 | 143 | — | 0260-volume.js |
| volumeAuto | 17473 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17485 | 6 | — | 0260-volume.js |
| drawSphere | 17493 | 26 | — | 0260-volume.js |
| clearVolume | 17520 | 8 | — | 0260-volume.js |
| setVolumeShade | 17530 | 15 | — | 0260-volume.js |
| solidNow | 17553 | 7 | — | 0260-volume.js |
| showSolidValues | 17560 | 17 | — | 0260-volume.js |
| solidRefresh | 17578 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17583 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17590 | 30 | — | 0260-volume.js |
| volumeSetup | 17621 | 10 | — | 0260-volume.js |
| realRegion | 17641 | 10 | — | 0260-volume.js |
| findRealRegion | 17651 | 58 | — | 0260-volume.js |
| signChanges | 17710 | 9 | — | 0260-volume.js |
| polar | 17719 | 1 | — | 0260-volume.js |
| regionExpr | 17722 | 6 | — | 0260-volume.js |
| regionNumeric | 17730 | 10 | — | 0260-volume.js |
| regionDigits | 17741 | 1 | — | 0260-volume.js |
| regionExact | 17747 | 1 | — | 0260-volume.js |
| regionIntegral | 17750 | 9 | — | 0260-volume.js |
| aboutValue | 17760 | 1 | — | 0260-volume.js |
| computeVolume | 17763 | 32 | — | 0260-volume.js |
| encOffer | 17798 | 9 | — | 0260-volume.js |
| computeSurface | 17809 | 64 | — | 0260-volume.js |
| encD | 17896 | 1 | — | 0260-volume.js |
| encGrid | 17898 | 5 | — | 0260-volume.js |
| encParts | 17904 | 22 | — | 0260-volume.js |
| encEdge | 17928 | 14 | — | 0260-volume.js |
| nearSimples | 17943 | 12 | — | 0260-volume.js |
| nearSimple | 17955 | 1 | — | 0260-volume.js |
| shiftSq | 17957 | 1 | — | 0260-volume.js |
| encValues | 17959 | 1 | — | 0260-volume.js |
| encRound | 17961 | 39 | — | 0260-volume.js |
| encRect | 18002 | 33 | — | 0260-volume.js |
| encSum | 18037 | 28 | — | 0260-volume.js |
| encNumeric | 18067 | 6 | — | 0260-volume.js |
| encText | 18074 | 12 | — | 0260-volume.js |
| encExpr | 18088 | 13 | — | 0260-volume.js |
| encIntegral | 18103 | 20 | — | 0260-volume.js |
| encRegion | 18126 | 34 | — | 0260-volume.js |
| computeEnclosed | 18161 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18251 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18252 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18265 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18277 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18298 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18300 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18400 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18473 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18490 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18490 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18492 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18499 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18514 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18522 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18528 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18562 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18572 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18584 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18668 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18674 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18683 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18762 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18764 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18773 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18798 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18829 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18895 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18915 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18928 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18939 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18940 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18946 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19004 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19005 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19005 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19006 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19007 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19008 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19009 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19046 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19060 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19061 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19067 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19091 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19100 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19135 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19142 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19145 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19152 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19170 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19174 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19198 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19205 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19210 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19211 | 184 | — | 0290-3d-plot-1.js |
| zRange3d | 19396 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19409 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19459 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19467 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19483 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19517 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19535 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19536 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19543 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19549 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19561 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19566 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19581 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19600 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19621 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19671 | 10 | — | 0290-3d-plot-1.js |
| labText | 19682 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19685 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19686 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19697 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19712 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19717 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19736 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19751 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19780 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19782 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19784 | 1 | — | 0290-3d-plot-1.js |
| digits | 19786 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19796 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19800 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19807 | 29 | — | 0290-3d-plot-1.js |
| digText | 19837 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19846 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19848 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19850 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19854 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19866 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19946 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19955 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19971 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19978 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20151 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20178 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20207 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20228 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20240 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20253 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20266 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20324 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20327 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20356 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20434 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20465 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20506 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20551 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20558 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20564 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20573 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20578 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20584 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20585 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20586 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20590 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20591 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20592 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20600 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20652 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20676 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20733 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20763 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20794 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20818 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20825 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20880 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20887 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21098 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21117 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21160 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21163 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21164 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21166 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21170 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21176 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21291 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21340 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21360 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21495 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21508 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21565 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21686 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21851 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21894 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22094 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22115 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22117 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22128 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22147 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22178 | 1 | — | 0310-3d-plot-3.js |
| pp | 22180 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22183 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22190 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22200 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22207 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22245 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22285 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22293 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22300 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22330 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22332 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22339 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22356 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22370 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22445 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22560 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22630 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22659 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22712 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22737 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22796 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22808 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23060 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23064 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23847 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23860 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23881 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23912 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24132 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24133 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24135 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24144 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24145 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24147 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24150 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24151 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24157 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24168 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24169 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24182 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24215 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24229 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24249 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24272 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24296 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24317 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24332 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24352 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24378 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24388 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24412 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24425 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24451 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24988 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24994 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24996 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25015 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25073 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25077 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25083 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25091 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25103 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25309 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25312 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25315 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25316 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25317 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25343 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25350 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25362 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25371 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25391 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25414 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25420 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25424 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25443 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25481 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25525 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25559 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25561 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25562 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25568 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25570 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25582 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25595 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25607 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25618 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25637 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25650 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25672 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25679 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25691 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25696 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25741 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25769 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25784 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25821 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25889 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26109 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26134 | 14 | — | 0380-user-definitions.js |
| noteNames | 26149 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26168 | 8 | — | 0380-user-definitions.js |
| noArgument | 26177 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26178 | 27 | — | 0380-user-definitions.js |
| renameDef | 26209 | 9 | — | 0380-user-definitions.js |
| defsNow | 26219 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26225 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26241 | 1 | — | 0380-user-definitions.js |
| openDefs | 26242 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26388 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26396 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26415 | 9 | — | 0390-exchange-rates.js |
| openRates | 26424 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26458 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26468 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26469 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26478 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26489 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26499 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26543 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26564 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26576 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26589 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26602 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26603 | 28 | — | 0400-history-search-selection.js |
| selKey | 26636 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26637 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26661 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26686 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26694 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26723 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26731 | 12 | — | 0400-history-search-selection.js |
| selMore | 26743 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26816 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26821 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26833 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26834 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26850 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26859 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26884 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26909 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26923 | 7 | — | 0410-memory-keys.js |
| showMemory | 26930 | 10 | — | 0410-memory-keys.js |
| memOp | 26946 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26963 | 3 | — | 0410-memory-keys.js |
| memAdd | 26966 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27025 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27030 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27047 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27057 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27063 | 5 | — | 0420-what-is-new.js |
| closeNews | 27070 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27071 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27122 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27145 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27146 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27149 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27160 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27162 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27191 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27201 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27206 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27215 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27265 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27267 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27283 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27292 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27301 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27319 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27341 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27359 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27368 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27385 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27388 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27394 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27403 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27413 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27424 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27448 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27469 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27470 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27484 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27490 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27496 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27511 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27615 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27622 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27650 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27656 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27665 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27672 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27679 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27681 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27687 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27692 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27697 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27698 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27699 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27708 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27713 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27724 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27731 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27755 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27758 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27775 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27806 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27813 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27816 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27819 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27823 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27834 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27853 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28072 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28090 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28092 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28100 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28103 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28112 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28119 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28126 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28154 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28155 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28159 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28171 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28185 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28247 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28280 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28368 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28381 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28414 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28478 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28480 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28518 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28525 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28527 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28528 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28530 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28530 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28532 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28534 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28537 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28541 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28541 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28543 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28544 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28545 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28547 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28549 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28562 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28566 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28567 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28571 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28630 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28640 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28650 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28748 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28822 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28871 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28945 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28985 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28991 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29049 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29056 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29058 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29078 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29079 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29080 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29082 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29085 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29086 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29132 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29147 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29151 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29157 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29163 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29209 | 1 | — | 0450-conversion.js |
| fuelFrom | 29210 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29213 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29232 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29234 | 5 | — | 0460-statistics-1.js |
| statNum | 29240 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29255 | 5 | — | 0460-statistics-1.js |
| statVal | 29264 | 4 | — | 0460-statistics-1.js |
| statPlain | 29276 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29287 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29299 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29311 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29324 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29331 | 4 | — | 0460-statistics-1.js |
| statMedian | 29341 | 1 | — | 0460-statistics-1.js |
| statSum | 29345 | 5 | — | 0460-statistics-1.js |
| statOne | 29351 | 17 | — | 0460-statistics-1.js |
| allSame | 29371 | 1 | — | 0460-statistics-1.js |
| statLine | 29374 | 17 | — | 0460-statistics-1.js |
| statR2 | 29393 | 10 | — | 0460-statistics-1.js |
| statModels | 29404 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29521 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29534 | 21 | — | 0460-statistics-1.js |
| slipKey | 29583 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29585 | 155 | — | 0460-statistics-1.js |
| importDecode | 29755 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29772 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29793 | 7 | — | 0460-statistics-1.js |
| importParse | 29801 | 33 | — | 0460-statistics-1.js |
| importFailText | 29834 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29845 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29860 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29935 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29959 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29965 | 2 | — | 0460-statistics-1.js |
| noteWord | 29969 | 1 | — | 0460-statistics-1.js |
| noteUses | 29971 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29985 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30659 | 9 | — | 0460-statistics-1.js |
| DISTS | 30669 | 7 | — | 0460-statistics-1.js |
| distCheck | 30678 | 7 | — | 0460-statistics-1.js |
| distPdf | 30686 | 14 | — | 0460-statistics-1.js |
| distMoments | 30721 | 7 | — | 0470-statistics-2.js |
| distRange | 30728 | 8 | — | 0470-statistics-2.js |
| distExpr | 30742 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30759 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30802 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30830 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30846 | 8 | — | 0470-statistics-2.js |
| tickNum | 30854 | 1 | — | 0470-statistics-2.js |
| binStep | 30858 | 10 | — | 0470-statistics-2.js |
| statPoly | 30869 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30890 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30892 | 1 | — | 0470-statistics-2.js |
| statsNow | 30898 | 1 | — | 0470-statistics-2.js |
| statsWith | 30905 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30917 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30940 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30954 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31692 | 5 | — | 0470-statistics-2.js |
| convertPane | 31699 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31706 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32118 | 1 | — | 0480-tools-1.js |
| toolMatches | 32119 | 6 | — | 0480-tools-1.js |
| toolTexts | 32130 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32143 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32152 | 4 | — | 0480-tools-1.js |
| toolMoment | 32161 | 1 | — | 0480-tools-1.js |
| toolCopy | 32162 | 1 | — | 0480-tools-1.js |
| toolKeep | 32163 | 1 | — | 0480-tools-1.js |
| toolMemo | 32165 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32166 | 1 | — | 0480-tools-1.js |
| itApi | 32167 | 8 | — | 0480-tools-1.js |
| loadCAD | 32176 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32182 | 4 | — | 0480-tools-1.js |
| cadApi | 32186 | 12 | — | 0480-tools-1.js |
| openCAD | 32198 | 4 | — | 0480-tools-1.js |
| pickCad | 32204 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32229 | 8 | — | 0480-tools-1.js |
| cadArrived | 32237 | 26 | — | 0480-tools-1.js |
| loadAR | 32264 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32267 | 4 | — | 0480-tools-1.js |
| arApi | 32273 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32280 | 3 | — | 0480-tools-1.js |
| loadTech | 32286 | 4 | — | 0480-tools-1.js |
| jsonOf | 32290 | 1 | — | 0480-tools-1.js |
| techApi | 32291 | 23 | — | 0480-tools-1.js |
| openTech | 32314 | 3 | — | 0480-tools-1.js |
| addToolLine | 32319 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32333 | 1 | — | 0480-tools-1.js |
| itKindOf | 32338 | 15 | — | 0480-tools-1.js |
| itWork | 32353 | 4 | — | 0480-tools-1.js |
| itPreview | 32358 | 8 | — | 0480-tools-1.js |
| itCommit | 32367 | 8 | — | 0480-tools-1.js |
| updateItBand | 32378 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32394 | 3 | — | 0480-tools-1.js |
| useTool | 32397 | 11 | — | 0480-tools-1.js |
| toolRow | 32408 | 5 | — | 0480-tools-1.js |
| openTools | 32413 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32479 | 2 | — | 0480-tools-1.js |
| PV | 32482 | 23 | — | 0480-tools-1.js |
| PHYS | 32507 | 144 | — | 0480-tools-1.js |
| sigDigits | 32652 | 8 | — | 0480-tools-1.js |
| sigRound | 32662 | 13 | — | 0480-tools-1.js |
| unitShow | 32676 | 1 | — | 0480-tools-1.js |
| supNum | 32677 | 1 | — | 0480-tools-1.js |
| unitDim | 32680 | 8 | — | 0480-tools-1.js |
| ownPut | 32690 | 7 | — | 0480-tools-1.js |
| closedExpr | 32700 | 1 | — | 0480-tools-1.js |
| physValue | 32701 | 15 | — | 0480-tools-1.js |
| physParse | 32717 | 6 | — | 0480-tools-1.js |
| physSolve | 32724 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32765 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32962 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32963 | 1 | — | 0480-tools-1.js |
| prRng | 32966 | 5 | — | 0480-tools-1.js |
| prGcd | 32971 | 1 | — | 0480-tools-1.js |
| prQ | 32972 | 1 | — | 0480-tools-1.js |
| prQtext | 32973 | 1 | — | 0480-tools-1.js |
| prPoly | 32976 | 9 | — | 0480-tools-1.js |
| prMake | 32986 | 75 | — | 0480-tools-1.js |
| prSteps | 33062 | 1 | — | 0480-tools-1.js |
| prAsk | 33063 | 6 | — | 0480-tools-1.js |
| prAnswer | 33070 | 8 | — | 0480-tools-1.js |
| prParts | 33079 | 7 | — | 0480-tools-1.js |
| prJudge | 33087 | 23 | — | 0480-tools-1.js |
| prHint | 33111 | 11 | — | 0480-tools-1.js |
| prRedo | 33122 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33123 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33124 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33128 | 2 | — | 0480-tools-1.js |
| prIsIT | 33130 | 1 | — | 0480-tools-1.js |
| prSub | 33131 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33132 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33133 | 76 | — | 0480-tools-1.js |
| prAskIT | 33209 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33235 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33247 | 18 | — | 0480-tools-1.js |
| prHintIT | 33266 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33294 | 32 | — | 0480-tools-1.js |
| itGoName | 33442 | 6 | — | 0490-tools-2.js |
| itGo | 33448 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33453 | 23 | — | 0490-tools-2.js |
| openITIndex | 33476 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33490 | 13 | — | 0490-tools-2.js |
| prPrint | 33503 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33513 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33623 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33707 | 1 | — | 0490-tools-2.js |
| cardOf | 33716 | 1 | — | 0490-tools-2.js |
| levelName | 33717 | 1 | — | 0490-tools-2.js |
| openLearn | 33718 | 30 | — | 0490-tools-2.js |
| cardGraph | 33749 | 34 | — | 0490-tools-2.js |
| cardExample | 33787 | 18 | — | 0490-tools-2.js |
| cardSection | 33805 | 1 | — | 0490-tools-2.js |
| symLearned | 33822 | 1 | — | 0490-tools-2.js |
| symDictInto | 33823 | 26 | — | 0490-tools-2.js |
| symExample | 33853 | 7 | — | 0490-tools-2.js |
| symSlider | 33861 | 25 | — | 0490-tools-2.js |
| openSymCard | 33887 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33914 | 33 | — | 0490-tools-2.js |
| openCard | 33948 | 34 | — | 0490-tools-2.js |
| autoArgs | 33983 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33993 | 27 | — | 0490-tools-2.js |
| keyWhere | 34024 | 8 | — | 0490-tools-2.js |
| howShown | 34032 | 1 | — | 0490-tools-2.js |
| howGo | 34033 | 1 | — | 0490-tools-2.js |
| howRow | 34034 | 9 | — | 0490-tools-2.js |
| cardForLine | 34044 | 24 | — | 0490-tools-2.js |
| cardKeys | 34069 | 1 | — | 0490-tools-2.js |
| cardHow | 34074 | 7 | — | 0490-tools-2.js |
| lsE | 34082 | 1 | — | 0490-tools-2.js |
| lsS | 34083 | 1 | — | 0490-tools-2.js |
| ownText | 34085 | 1 | — | 0490-tools-2.js |
| lessonFill | 34096 | 10 | — | 0490-tools-2.js |
| prHow | 34108 | 1 | — | 0490-tools-2.js |
| unitSheet | 34111 | 10 | — | 0490-tools-2.js |
| newestLine | 34124 | 1 | — | 0490-tools-2.js |
| openToolId | 34125 | 1 | — | 0490-tools-2.js |
| open3dTry | 34126 | 7 | — | 0490-tools-2.js |
| needLine | 34133 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34134 | 36 | — | 0490-tools-2.js |
| openAppCard | 34170 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34189 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34194 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34202 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34214 | 8 | — | 0500-lists.js |
| openLists | 34222 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34232 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34299 | 2 | — | 0510-result-actions.js |
| copyActs | 34301 | 1 | — | 0510-result-actions.js |
| valueSheet | 34302 | 6 | — | 0510-result-actions.js |
| resultSheet | 34316 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34329 | 7 | — | 0510-result-actions.js |
| keepResult | 34343 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34517 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34725 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34765 | 1 | — | 0520-settings.js |
| updateChips | 34766 | 14 | — | 0520-settings.js |
| fitBar | 34788 | 6 | — | 0520-settings.js |
| fitEntry | 34808 | 12 | — | 0520-settings.js |
| fieldInSight | 34821 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34831 | 10 | — | 0520-settings.js |
| precisionSheet | 34842 | 14 | — | 0520-settings.js |
| cycle | 34856 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34882 | 5 | — | 0530-about.js |
| shareApp | 34888 | 6 | — | 0530-about.js |
| sendFeedback | 34896 | 9 | — | 0530-about.js |
| openAbout | 34905 | 51 | — | 0530-about.js |
| loadLicenses | 34957 | 10 | — | 0530-about.js |
| openLicenses | 34967 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34997 | 1 | — | 0540-pro.js |
| proPrompt | 35003 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35040 | 5 | — | 0540-pro.js |
| openTerms | 35048 | 1 | — | 0540-pro.js |
| cautionLine | 35054 | 4 | — | 0540-pro.js |
| joinSentences | 35059 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35064 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35076 | 1 | — | 0540-pro.js |
| PRO_LINE | 35078 | 24 | — | 0540-pro.js |
| PRO_INFO | 35103 | 32 | — | 0540-pro.js |
| proFeatures | 35139 | 7 | — | 0540-pro.js |
| proIco | 35169 | 6 | — | 0540-pro.js |
| freeFeatures | 35176 | 6 | — | 0540-pro.js |
| openPro | 35182 | 7 | — | 0540-pro.js |
| proStrip | 35193 | 18 | — | 0540-pro.js |
| fillPro | 35211 | 78 | — | 0540-pro.js |
| buyPro | 35289 | 4 | — | 0540-pro.js |
| restorePro | 35293 | 5 | — | 0540-pro.js |
| proChanged | 35299 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35315 | 30 | — | 0550-export.js |
| plainNumber | 35350 | 4 | — | 0550-export.js |
| clearHistImport | 35362 | 4 | histImport | 0550-export.js |
| importHistory | 35366 | 6 | histImport | 0550-export.js |
| csvContext | 35387 | 6 | — | 0550-export.js |
| readContext | 35393 | 13 | — | 0550-export.js |
| mapSnapshot | 35406 | 1 | — | 0550-export.js |
| fitFormOk | 35411 | 1 | — | 0550-export.js |
| histArith | 35412 | 1 | — | 0550-export.js |
| histValueOk | 35413 | 1 | — | 0550-export.js |
| saysExact | 35416 | 1 | — | 0550-export.js |
| keptValueOk | 35417 | 1 | — | 0550-export.js |
| histDec | 35425 | 1 | — | 0550-export.js |
| histKindCell | 35433 | 1 | — | 0550-export.js |
| histValueCell | 35440 | 1 | — | 0550-export.js |
| histSolFits | 35443 | 9 | — | 0550-export.js |
| histValueFits | 35455 | 21 | — | 0550-export.js |
| histToolFromFile | 35480 | 15 | — | 0550-export.js |
| exprForm | 35499 | 1 | — | 0550-export.js |
| histKeyExpr | 35500 | 1 | — | 0550-export.js |
| histFromComma | 35502 | 7 | — | 0550-export.js |
| histFromFile | 35513 | 6 | — | 0550-export.js |
| histExprFromFile | 35522 | 4 | — | 0550-export.js |
| histMinute | 35528 | 1 | — | 0550-export.js |
| histFileSame | 35541 | 23 | — | 0550-export.js |
| histAnswerKey | 35567 | 6 | — | 0550-export.js |
| histSameLine | 35576 | 2 | — | 0550-export.js |
| renumberRead | 35582 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35597 | 6 | — | 0550-export.js |
| parseHistoryFile | 35604 | 92 | — | 0550-export.js |
| histCsvKey | 35721 | 1 | — | 0550-export.js |
| readHistoryFile | 35730 | 85 | histPinned | 0550-export.js |
| historyFileText | 35819 | 1 | — | 0550-export.js |
| exportHistory | 35822 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35853 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35858 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35866 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35876 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35882 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35891 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35909 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35939 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35962 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35969 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36004 | 7 | — | 0570-back-pause.js |
| resetKeys | 36015 | 5 | — | 0570-back-pause.js |
| resetSheet | 36020 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36045 | 12 | — | 0570-back-pause.js |
| undoReady | 36059 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36063 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36065 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36068 | 7 | — | 0570-back-pause.js |
| resetAll | 36075 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36105 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36114 | 23 | — | 0570-back-pause.js |
| defsOf | 36137 | 1 | — | 0570-back-pause.js |
| namesGone | 36139 | 10 | — | 0570-back-pause.js |
| putBackLater | 36152 | 7 | — | 0570-back-pause.js |
| lostSheet | 36161 | 10 | — | 0570-back-pause.js |
| resetUndo | 36171 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36232 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36241 | 4 | — | 0570-back-pause.js |
| plainObj | 36245 | 1 | — | 0570-back-pause.js |
| keptInner | 36247 | 1 | — | 0570-back-pause.js |
| nameOk | 36249 | 1 | — | 0570-back-pause.js |
| textOk | 36250 | 1 | — | 0570-back-pause.js |
| defVarOk | 36251 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36252 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36255 | 2 | — | 0570-back-pause.js |
| backupValue | 36258 | 57 | — | 0570-back-pause.js |
| backupCheck | 36318 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36367 | 4 | — | 0570-back-pause.js |
| utf8Size | 36392 | 10 | — | 0570-back-pause.js |
| megabytes | 36402 | 1 | — | 0570-back-pause.js |
| groupedInt | 36403 | 1 | — | 0570-back-pause.js |
| backupOver | 36405 | 35 | — | 0570-back-pause.js |
| backupData | 36441 | 24 | — | 0570-back-pause.js |
| backupExport | 36465 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36502 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36516 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36534 | 13 | — | 0570-back-pause.js |
| backupArrived | 36548 | 7 | — | 0570-back-pause.js |
| backupSheet | 36556 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36586 | 1 | — | 0570-back-pause.js |
| defineEach | 36588 | 13 | — | 0570-back-pause.js |
| backupApply | 36601 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36652 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36653 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36686 | 3 | — | 0580-boot.js |
| activeSkin | 36689 | 1 | — | 0580-boot.js |
| skinFace | 36691 | 6 | — | 0580-boot.js |
| openSettingAt | 36698 | 8 | — | 0580-boot.js |
| openThemes | 36707 | 5 | — | 0580-boot.js |
| closeSkinTip | 36717 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36718 | 21 | skinTip | 0580-boot.js |
| tellBars | 36742 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36752 | 7 | — | 0580-boot.js |
| addKeyHint | 36760 | 4 | — | 0580-boot.js |
| syncKeyHints | 36764 | 6 | — | 0580-boot.js |
| fitKeyHints | 36772 | 13 | — | 0580-boot.js |
| applyTheme | 36786 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36817 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36841 | 20 | — | 0580-boot.js |
| chooseLanguage | 36864 | 5 | — | 0580-boot.js |
| langAutoLabel | 36870 | 5 | — | 0580-boot.js |
| langAutoNote | 36875 | 1 | — | 0580-boot.js |
| setLanguage | 36876 | 25 | — | 0580-boot.js |
| boot | 36925 | 29 | — | 0580-boot.js |
| startupMark | 36959 | 8 | — | 0580-boot.js |
| startEngine | 36967 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
