# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,550、ページの関数の一番上の関数 1,754、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24284 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32314 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31341 | 673 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25700 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5515 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24028 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33201 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 29157 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 27142 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 14379 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35988 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17736 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26355 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23113 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9399 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34292 | 189 | tools | 0480-tools-1.js |
| build3d | 20421 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22106 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21191 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17959 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22905 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11820 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30941 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27511 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17215 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 34031 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17479 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18523 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4944 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15082 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11989 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1815 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2810 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29394 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1637 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11141 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1822 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2315 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27692 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8515 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27805 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31214 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1819 | 57 | 2 | keepLine, releaseKept |
| histSel | 1797 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1824 | 8 | 2 | liveCell, liveCellOff |
| page | 2106 | 7 | 2 | setPage, settingsChanged |
| sugData | 13131 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1799 | 5 | 2 | memAdd, memOp |
| backupTip | 38177 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1797 | 4 | 2 | closeNews, showNews |
| fromBand | 1825 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5444 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5444 | 3 | 2 | commit, commitWork |
| skinTip | 38242 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1797 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1824 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1895 | 2 | 2 | autoFold, foldKeys |
| refitT | 810 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 891 | 1 | 2 | openSettings, saveSettings |
| livePending | 1823 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5444 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12478 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13131 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36880 | 1 | 2 | clearHistImport, importHistory |
| S | 859 | 81 | 1 | openSettings |
| NF | 923 | 44 | 1 | applyNumFmt |
| commaMode | 923 | 33 | 1 | applyNumFmt |
| engineReady | 3521 | 11 | 1 | startEngine |
| ansNos | 1655 | 10 | 1 | setAnsNos |
| PRO | 1200 | 6 | 1 | proChanged |
| keysFolded | 2359 | 6 | 1 | foldKeys |
| rpnKeys | 2270 | 5 | 1 | buildKeypad |
| dualKeys | 2315 | 5 | 1 | applyDualKeys |
| histTouching | 1838 | 4 | 1 | histTouchEnd |
| digitsSeen | 28583 | 4 | 1 | digitsMark |
| histReveal | 1828 | 3 | 1 | revealHistLine |
| pinch | 1955 | 3 | 1 | bindPinch |
| engineName | 36394 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1823 | 2 | 1 | showPreview |
| progEl | 2487 | 2 | 1 | progBand |
| rpnEl | 2687 | 2 | 1 | rpnPaint |
| previewTimer | 3521 | 2 | 1 | exprChanged |
| busyTimer | 5444 | 2 | 1 | commitWork |
| flashTimer | 5808 | 2 | 1 | flashRecorded |
| iRad | 15488 | 2 | 1 | computeCurveSolid |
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
| setAnsFromPage | 577 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 788 | 1 | — | 0040-settings.js |
| clampText | 789 | 1 | — | 0040-settings.js |
| textFactor | 790 | 1 | — | 0040-settings.js |
| textScale | 791 | 1 | — | 0040-settings.js |
| histScale | 792 | 1 | — | 0040-settings.js |
| wrapMode | 800 | 1 | — | 0040-settings.js |
| wrapChars | 801 | 1 | — | 0040-settings.js |
| applyWrap | 802 | 5 | — | 0040-settings.js |
| applyTextSize | 811 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 827 | 5 | refitT | 0040-settings.js |
| setTextFactor | 834 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 905 | 4 | — | 0050-number-format.js |
| localeFormat | 912 | 11 | — | 0050-number-format.js |
| groupLike | 930 | 14 | — | 0050-number-format.js |
| applyNumFmt | 945 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 977 | 14 | — | 0050-number-format.js |
| isDigit | 991 | 1 | — | 0050-number-format.js |
| ungroupDots | 997 | 5 | — | 0050-number-format.js |
| unApart | 1005 | 1 | — | 0050-number-format.js |
| toInternal | 1006 | 12 | — | 0050-number-format.js |
| basedPoint | 1019 | 1 | — | 0050-number-format.js |
| toDisplay | 1024 | 1 | — | 0050-number-format.js |
| answerDisplay | 1026 | 1 | — | 0050-number-format.js |
| withSigns | 1027 | 7 | — | 0050-number-format.js |
| displayed | 1034 | 8 | — | 0050-number-format.js |
| mathSource | 1059 | 13 | — | 0050-number-format.js |
| commaMath | 1073 | 17 | — | 0050-number-format.js |
| decSign | 1091 | 1 | — | 0050-number-format.js |
| digitSpaces | 1103 | 27 | — | 0050-number-format.js |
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
| plainerForms | 1494 | 18 | — | 0060-pro.js |
| engineOpts | 1512 | 7 | — | 0060-pro.js |
| timeLimit | 1542 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1560 | 14 | — | 0070-history.js |
| histLineCheck | 1602 | 16 | — | 0070-history.js |
| validAnsNo | 1618 | 1 | — | 0070-history.js |
| histNoOf | 1636 | 1 | — | 0070-history.js |
| numberLines | 1639 | 6 | histNo | 0070-history.js |
| ansSkip | 1654 | 1 | — | 0070-history.js |
| setAnsNos | 1663 | 4 | ansNos | 0070-history.js |
| ansOf | 1669 | 13 | — | 0070-history.js |
| ansFollowHistory | 1684 | 9 | — | 0070-history.js |
| ansOfNow | 1694 | 7 | — | 0070-history.js |
| keepAsAns | 1703 | 15 | — | 0070-history.js |
| ansAgain | 1718 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1741 | 6 | — | 0070-history.js |
| ansNowAt | 1748 | 6 | — | 0070-history.js |
| toAsk | 1769 | 1 | — | 0070-history.js |
| askUses | 1770 | 16 | — | 0070-history.js |
| saveHistoryNow | 1787 | 1 | — | 0070-history.js |
| trimHistory | 1790 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1849 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1855 | 1 | — | 0080-elements-1.js |
| histUser | 1856 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1857 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1883 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1898 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1909 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1931 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1937 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1956 | 1 | — | 0080-elements-1.js |
| pinchApply | 1959 | 9 | — | 0080-elements-1.js |
| freezeLong | 1972 | 9 | — | 0080-elements-1.js |
| thawLong | 1981 | 1 | — | 0080-elements-1.js |
| bindPinch | 1982 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2092 | 1 | — | 0080-elements-1.js |
| makeKey | 2131 | 46 | — | 0080-elements-1.js |
| bindPress | 2180 | 25 | — | 0080-elements-1.js |
| openVarPop | 2208 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2220 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2226 | 1 | — | 0080-elements-1.js |
| symPage | 2230 | 23 | — | 0080-elements-1.js |
| symFields | 2254 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2271 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2317 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2340 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2341 | 12 | — | 0080-elements-1.js |
| foldKeys | 2360 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2376 | 35 | — | 0080-elements-1.js |
| setPage | 2411 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2424 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2437 | 9 | — | 0080-elements-1.js |
| progOn | 2457 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2458 | 4 | — | 0080-elements-1.js |
| progType | 2463 | 7 | — | 0080-elements-1.js |
| progInt | 2471 | 5 | — | 0080-elements-1.js |
| progParts | 2476 | 11 | — | 0080-elements-1.js |
| progBand | 2488 | 10 | progEl | 0080-elements-1.js |
| progSave | 2498 | 1 | — | 0080-elements-1.js |
| rpnClean | 2514 | 10 | — | 0080-elements-1.js |
| rpnItem | 2525 | 8 | — | 0080-elements-1.js |
| rpnLine | 2534 | 1 | — | 0080-elements-1.js |
| rpnFill | 2536 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2543 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2550 | 1 | — | 0080-elements-1.js |
| rpnSave | 2552 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2553 | 1 | — | 0080-elements-1.js |
| rpnKey | 2557 | 7 | — | 0080-elements-1.js |
| rpnArg | 2567 | 14 | — | 0080-elements-1.js |
| rpnWork | 2584 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2594 | 1 | — | 0080-elements-1.js |
| rpnTake | 2595 | 16 | — | 0080-elements-1.js |
| rpnOp | 2611 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2636 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2647 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2658 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2664 | 7 | — | 0080-elements-1.js |
| rpnShown | 2675 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2688 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2717 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2720 | 6 | — | 0080-elements-1.js |
| progRefresh | 2727 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2732 | 37 | — | 0080-elements-1.js |
| offerUndo | 2778 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2783 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2801 | 6 | — | 0080-elements-1.js |
| nfOpts | 2811 | 1 | — | 0080-elements-1.js |
| tgt | 2815 | 1 | — | 0080-elements-1.js |
| boxed | 2815 | 1 | — | 0080-elements-1.js |
| targetChanged | 2818 | 1 | — | 0080-elements-1.js |
| boxSelected | 2820 | 1 | — | 0080-elements-1.js |
| insert | 2823 | 34 | — | 0080-elements-1.js |
| naturalKey | 2862 | 17 | — | 0080-elements-1.js |
| naturalMove | 2881 | 11 | — | 0080-elements-1.js |
| mlOn | 2900 | 1 | — | 0080-elements-1.js |
| mlSetup | 2911 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2942 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2944 | 1 | — | 0080-elements-1.js |
| mlFromField | 2948 | 22 | — | 0080-elements-1.js |
| mlPlain | 2970 | 5 | — | 0080-elements-1.js |
| mlChanged | 2977 | 9 | — | 0080-elements-1.js |
| mlText | 2986 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2987 | 2 | — | 0080-elements-1.js |
| mlWords | 2990 | 5 | — | 0080-elements-1.js |
| mlInsert | 2996 | 14 | — | 0080-elements-1.js |
| mlAction | 3011 | 8 | — | 0080-elements-1.js |
| action | 3019 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3109 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3228 | 14 | — | 0080-elements-1.js |
| autosize | 3242 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3264 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3271 | 15 | — | 0080-elements-1.js |
| revealX | 3286 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3309 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3344 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3345 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3381 | 1 | — | 0086-key-modes.js |
| kmParen | 3383 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3389 | 5 | — | 0086-key-modes.js |
| kmBuild | 3394 | 12 | — | 0086-key-modes.js |
| kmTitle | 3406 | 1 | — | 0086-key-modes.js |
| kmChoose | 3407 | 5 | — | 0086-key-modes.js |
| kmSet | 3412 | 4 | — | 0086-key-modes.js |
| kmSync | 3417 | 22 | — | 0086-key-modes.js |
| kmLeave | 3440 | 1 | — | 0086-key-modes.js |
| focusExpr | 3441 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3455 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3474 | 9 | — | 0090-elements-2.js |
| givenExpr | 3490 | 21 | — | 0090-elements-2.js |
| normalizeField | 3511 | 7 | — | 0090-elements-2.js |
| noteField | 3528 | 9 | — | 0090-elements-2.js |
| stepField | 3537 | 13 | — | 0090-elements-2.js |
| syncTyping | 3552 | 1 | — | 0090-elements-2.js |
| exprChanged | 3553 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3574 | 1 | — | 0090-elements-2.js |
| asRead | 3575 | 1 | — | 0090-elements-2.js |
| treeProblem | 3577 | 22 | — | 0090-elements-2.js |
| isOpen | 3600 | 1 | — | 0090-elements-2.js |
| updateMathView | 3604 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3637 | 9 | — | 0090-elements-2.js |
| mathMarks | 3649 | 9 | — | 0090-elements-2.js |
| naturalSource | 3662 | 8 | — | 0090-elements-2.js |
| revealAt | 3670 | 10 | — | 0090-elements-2.js |
| revealIn | 3681 | 5 | — | 0090-elements-2.js |
| inputNotes | 3731 | 70 | — | 0090-elements-2.js |
| withNotes | 3803 | 10 | — | 0090-elements-2.js |
| previewFor | 3815 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3840 | 9 | — | 0090-elements-2.js |
| previewRefs | 3852 | 9 | — | 0090-elements-2.js |
| runPreview | 3861 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3898 | 16 | — | 0090-elements-2.js |
| resultOf | 3916 | 1 | — | 0090-elements-2.js |
| shownText | 3917 | 6 | — | 0090-elements-2.js |
| displayResult | 3923 | 6 | — | 0090-elements-2.js |
| copyResultText | 3931 | 5 | — | 0090-elements-2.js |
| latexOf | 3939 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3973 | 20 | — | 0090-elements-2.js |
| ungroupText | 3995 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4001 | 4 | — | 0090-elements-2.js |
| resultText | 4005 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4016 | 40 | — | 0090-elements-2.js |
| supText | 4069 | 1 | — | 0090-elements-2.js |
| topApprox | 4071 | 13 | — | 0090-elements-2.js |
| resultLines | 4085 | 7 | — | 0090-elements-2.js |
| hasUnits | 4093 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4099 | 7 | — | 0090-elements-2.js |
| numberNodes | 4109 | 41 | — | 0090-elements-2.js |
| plainInto | 4151 | 14 | — | 0090-elements-2.js |
| groupText | 4171 | 14 | — | 0090-elements-2.js |
| mathWords | 4189 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4253 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4284 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4321 | 7 | — | 0090-elements-2.js |
| showResult | 4328 | 20 | — | 0090-elements-2.js |
| showReply | 4348 | 1 | — | 0090-elements-2.js |
| fitLines | 4351 | 33 | — | 0090-elements-2.js |
| isMathWord | 4387 | 1 | — | 0090-elements-2.js |
| mathResult | 4390 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4601 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4602 | 6 | — | 0090-elements-2.js |
| argName | 4688 | 8 | — | 0090-elements-2.js |
| argNames | 4696 | 1 | — | 0090-elements-2.js |
| kindText | 4697 | 7 | — | 0090-elements-2.js |
| localMessage | 4706 | 16 | — | 0090-elements-2.js |
| sayable | 4730 | 1 | — | 0090-elements-2.js |
| POLE | 4731 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4732 | 1 | — | 0090-elements-2.js |
| typedCall | 4734 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4738 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4749 | 1 | — | 0100-giac-1.js |
| casKind | 4753 | 4 | — | 0100-giac-1.js |
| lateReply | 4757 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4759 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4772 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4773 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4783 | 7 | — | 0100-giac-1.js |
| casHint | 4791 | 13 | — | 0100-giac-1.js |
| casLoad | 4807 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4811 | 9 | — | 0100-giac-1.js |
| casFailText | 4822 | 1 | — | 0100-giac-1.js |
| casPlain | 4829 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4830 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4835 | 6 | — | 0100-giac-1.js |
| casChecks | 4844 | 1 | — | 0100-giac-1.js |
| casSame | 4845 | 1 | — | 0100-giac-1.js |
| casClose | 4845 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4846 | 1 | — | 0100-giac-1.js |
| casCheck | 4846 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4853 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4883 | 21 | — | 0100-giac-1.js |
| casAngled | 4909 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4915 | 16 | — | 0100-giac-1.js |
| casSigned | 4934 | 9 | — | 0100-giac-1.js |
| casTry | 4944 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5092 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5115 | 64 | — | 0100-giac-1.js |
| whyNone | 5180 | 6 | — | 0100-giac-1.js |
| topArgs | 5187 | 10 | — | 0100-giac-1.js |
| orderNote | 5199 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5202 | 1 | — | 0100-giac-1.js |
| engineForm | 5203 | 1 | — | 0100-giac-1.js |
| exactAgain | 5214 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5225 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5263 | 15 | — | 0100-giac-1.js |
| quantityName | 5278 | 1 | — | 0100-giac-1.js |
| dimText | 5280 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5292 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5297 | 25 | — | 0100-giac-1.js |
| showPreview | 5330 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5342 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5343 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5344 | 36 | — | 0100-giac-1.js |
| inchHint | 5383 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5397 | 1 | — | 0100-giac-1.js |
| symbolNote | 5400 | 21 | — | 0100-giac-1.js |
| inNote | 5422 | 4 | — | 0100-giac-1.js |
| inchNote | 5426 | 10 | — | 0100-giac-1.js |
| cutMessage | 5437 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5459 | 1 | — | 0100-giac-1.js |
| fieldStep | 5460 | 1 | — | 0100-giac-1.js |
| later | 5461 | 1 | — | 0100-giac-1.js |
| waits | 5462 | 1 | — | 0100-giac-1.js |
| commit | 5483 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5502 | 7 | — | 0100-giac-1.js |
| exactCame | 5512 | 3 | — | 0100-giac-1.js |
| commitWork | 5515 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5800 | 1 | — | 0100-giac-1.js |
| keptStale | 5801 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5805 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5809 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5819 | 12 | — | 0100-giac-1.js |
| keepLine | 5831 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5872 | 20 | — | 0100-giac-1.js |
| releaseKept | 5894 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5926 | 1 | — | 0100-giac-1.js |
| keptCut | 5933 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5984 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6009 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6037 | 16 | — | 0100-giac-1.js |
| definitionMade | 6053 | 26 | — | 0100-giac-1.js |
| setInput | 6079 | 12 | — | 0100-giac-1.js |
| hasAns | 6097 | 1 | — | 0110-giac-2.js |
| ansResolved | 6098 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6119 | 7 | — | 0110-giac-2.js |
| announce | 6151 | 7 | — | 0110-giac-2.js |
| formBoxes | 6184 | 1 | — | 0110-giac-2.js |
| cfRow | 6186 | 1 | — | 0110-giac-2.js |
| cfCol | 6187 | 1 | — | 0110-giac-2.js |
| cfOp | 6188 | 1 | — | 0110-giac-2.js |
| cfBig | 6189 | 1 | — | 0110-giac-2.js |
| cfT | 6190 | 1 | — | 0110-giac-2.js |
| cfLbl | 6191 | 1 | — | 0110-giac-2.js |
| textWidth | 6291 | 1 | — | 0110-giac-2.js |
| cfTeX | 6293 | 1 | — | 0110-giac-2.js |
| renderTeX | 6294 | 4 | — | 0110-giac-2.js |
| scanBox | 6302 | 11 | — | 0110-giac-2.js |
| boxText | 6314 | 5 | — | 0110-giac-2.js |
| asUnknown | 6322 | 5 | — | 0110-giac-2.js |
| formUnknown | 6330 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6332 | 9 | — | 0110-giac-2.js |
| formVar | 6342 | 5 | — | 0110-giac-2.js |
| formValue | 6347 | 10 | — | 0110-giac-2.js |
| eqNames | 6358 | 4 | — | 0110-giac-2.js |
| countEq | 6362 | 1 | — | 0110-giac-2.js |
| formProblems | 6364 | 36 | — | 0110-giac-2.js |
| formMissing | 6401 | 9 | — | 0110-giac-2.js |
| openForm | 6411 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6534 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6596 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6620 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6670 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6674 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6709 | 7 | — | 0110-giac-2.js |
| showCellPos | 6716 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6721 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6750 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6760 | 1 | — | 0110-giac-2.js |
| buildEquations | 6761 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6795 | 2 | — | 0110-giac-2.js |
| removeEquation | 6797 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6808 | 6 | — | 0110-giac-2.js |
| eqSide | 6815 | 5 | — | 0110-giac-2.js |
| solveExpr | 6820 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6834 | 4 | — | 0110-giac-2.js |
| closeForm | 6838 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6850 | 4 | — | 0110-giac-2.js |
| focusBox | 6857 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6866 | 11 | — | 0110-giac-2.js |
| formEnter | 6880 | 17 | — | 0110-giac-2.js |
| formChanged | 6897 | 68 | — | 0110-giac-2.js |
| revealResult | 6969 | 14 | — | 0110-giac-2.js |
| formInsert | 6984 | 17 | — | 0110-giac-2.js |
| formCalculate | 7001 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7034 | 8 | — | 0110-giac-2.js |
| formRestore | 7042 | 8 | — | 0110-giac-2.js |
| formRemember | 7051 | 19 | — | 0110-giac-2.js |
| keepDraft | 7073 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7078 | 5 | — | 0110-giac-2.js |
| formStep | 7084 | 14 | — | 0110-giac-2.js |
| formClear | 7098 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7109 | 23 | — | 0110-giac-2.js |
| matrixCells | 7133 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7143 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7156 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7173 | 11 | — | 0110-giac-2.js |
| pasteValue | 7186 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7194 | 10 | — | 0110-giac-2.js |
| pastedValues | 7205 | 12 | — | 0110-giac-2.js |
| pasteText | 7219 | 6 | — | 0110-giac-2.js |
| clipApi | 7228 | 1 | — | 0110-giac-2.js |
| clipShow | 7231 | 4 | — | 0110-giac-2.js |
| clipLook | 7235 | 8 | — | 0110-giac-2.js |
| clipPaste | 7243 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7256 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7323 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7332 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7361 | 27 | — | 0110-giac-2.js |
| parseBlock | 7388 | 17 | — | 0110-giac-2.js |
| formPaste | 7405 | 42 | — | 0110-giac-2.js |
| splitTop | 7449 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7460 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7503 | 9 | — | 0110-giac-2.js |
| hasX | 7518 | 1 | — | 0110-giac-2.js |
| r6 | 7519 | 1 | — | 0110-giac-2.js |
| eqVars | 7520 | 4 | — | 0110-giac-2.js |
| formGraphable | 7524 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7544 | 12 | — | 0110-giac-2.js |
| around | 7556 | 1 | — | 0110-giac-2.js |
| pairText | 7557 | 1 | — | 0110-giac-2.js |
| formGraph | 7558 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7642 | 11 | — | 0120-giac-3.js |
| plotSystem | 7654 | 15 | — | 0120-giac-3.js |
| matrixRows | 7680 | 15 | — | 0120-giac-3.js |
| graphRoute | 7695 | 39 | — | 0120-giac-3.js |
| graphOf | 7734 | 23 | — | 0120-giac-3.js |
| graphLabel | 7758 | 2 | — | 0120-giac-3.js |
| plottable | 7765 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7774 | 1 | — | 0120-giac-3.js |
| beforeClose | 7776 | 4 | — | 0120-giac-3.js |
| selectBox | 7782 | 17 | — | 0120-giac-3.js |
| firstPart | 7801 | 1 | — | 0120-giac-3.js |
| referenceParts | 7815 | 1 | — | 0120-giac-3.js |
| referenceText | 7816 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7817 | 1 | — | 0120-giac-3.js |
| lineRefs | 7819 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7820 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7847 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7869 | 1 | — | 0120-giac-3.js |
| refsPut | 7871 | 22 | — | 0120-giac-3.js |
| putAns | 7897 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7908 | 1 | — | 0120-giac-3.js |
| isOwnName | 7919 | 1 | — | 0120-giac-3.js |
| ansApart | 7920 | 1 | — | 0120-giac-3.js |
| ansFixed | 7921 | 12 | — | 0120-giac-3.js |
| ansNot | 7933 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7947 | 1 | — | 0120-giac-3.js |
| hasConstant | 7980 | 4 | — | 0120-giac-3.js |
| rowValue | 7985 | 9 | — | 0120-giac-3.js |
| insertText | 7998 | 1 | — | 0120-giac-3.js |
| wrapValue | 7999 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8002 | 7 | — | 0120-giac-3.js |
| roundHowText | 8010 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8016 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8022 | 1 | — | 0120-giac-3.js |
| sureZeros | 8027 | 5 | — | 0120-giac-3.js |
| farFrom | 8033 | 8 | — | 0120-giac-3.js |
| halfUlp | 8042 | 1 | — | 0120-giac-3.js |
| keptValue | 8050 | 10 | — | 0120-giac-3.js |
| applyUnc | 8062 | 1 | — | 0120-giac-3.js |
| settlePM | 8067 | 1 | — | 0120-giac-3.js |
| settleUnc | 8072 | 23 | — | 0120-giac-3.js |
| pmRight | 8112 | 1 | — | 0120-giac-3.js |
| lossKind | 8113 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8128 | 1 | — | 0120-giac-3.js |
| lossFound | 8132 | 18 | — | 0120-giac-3.js |
| settleLoss | 8152 | 35 | — | 0120-giac-3.js |
| lossPreview | 8189 | 6 | — | 0120-giac-3.js |
| decParts | 8197 | 1 | — | 0120-giac-3.js |
| sigDigits | 8199 | 1 | — | 0120-giac-3.js |
| roundSig | 8201 | 1 | — | 0120-giac-3.js |
| decAgree | 8203 | 1 | — | 0120-giac-3.js |
| curPrecision | 8205 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8209 | 1 | — | 0120-giac-3.js |
| ansBack | 8225 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8243 | 1 | — | 0120-giac-3.js |
| bigGet | 8249 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8252 | 1 | — | 0120-giac-3.js |
| bigTried | 8253 | 1 | — | 0120-giac-3.js |
| hpGet | 8254 | 1 | — | 0120-giac-3.js |
| selUnc | 8258 | 5 | — | 0120-giac-3.js |
| lineUsable | 8264 | 1 | — | 0120-giac-3.js |
| refApprox | 8266 | 7 | — | 0120-giac-3.js |
| refineRefs | 8277 | 36 | — | 0120-giac-3.js |
| askExact | 8319 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8327 | 10 | — | 0120-giac-3.js |
| knowSure | 8339 | 26 | — | 0120-giac-3.js |
| sureRefs | 8366 | 6 | — | 0120-giac-3.js |
| lineAgain | 8377 | 1 | — | 0120-giac-3.js |
| ungrouped | 8378 | 1 | — | 0120-giac-3.js |
| bigExact | 8379 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8420 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8432 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8438 | 4 | — | 0120-giac-3.js |
| insertResult | 8443 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8482 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8491 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8493 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8499 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8500 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8508 | 1 | — | 0120-giac-3.js |
| renderHistory | 8516 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8555 | 4 | — | 0120-giac-3.js |
| drawOlder | 8559 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8574 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8578 | 12 | — | 0120-giac-3.js |
| historyItem | 8591 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8654 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8680 | 16 | — | 0120-giac-3.js |
| oneItems | 8703 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8704 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8705 | 11 | — | 0120-giac-3.js |
| oneLines | 8716 | 14 | — | 0120-giac-3.js |
| edgeFade | 8732 | 6 | — | 0120-giac-3.js |
| fadeSel | 8742 | 1 | — | 0120-giac-3.js |
| fadesIn | 8743 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8756 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8768 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8799 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8851 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8852 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8860 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8895 | 1 | — | 0120-giac-3.js |
| historyMenu | 8896 | 93 | — | 0120-giac-3.js |
| functionOfX | 8992 | 8 | — | 0120-giac-3.js |
| outerParens | 9001 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9020 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9079 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9089 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9099 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9112 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9117 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9129 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9131 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9144 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9147 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9167 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9173 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9174 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9181 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9211 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9212 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9216 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9234 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9352 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9399 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9590 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9652 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9687 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9708 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10822 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10836 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10839 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10845 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10846 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10863 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10867 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10868 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10880 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10890 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10952 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10992 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11125 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11167 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11174 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11175 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11187 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11188 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11189 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11190 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11196 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11222 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11233 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11247 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11315 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11357 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11366 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11375 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11384 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11394 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11410 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11418 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11424 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11440 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11445 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11457 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11458 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11460 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11463 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11469 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11482 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11483 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11485 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11492 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11510 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11521 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11526 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11540 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11556 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11563 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11571 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11572 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11621 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11623 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11670 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11688 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11696 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11717 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11718 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11731 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11747 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11781 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11795 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11802 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11803 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11815 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11820 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11981 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11991 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12009 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12018 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12039 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12045 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12066 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12072 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12082 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12097 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12129 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12134 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12173 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12203 | 4 | — | 0150-a-line-of-the.js |
| layers | 12207 | 17 | — | 0150-a-line-of-the.js |
| panel | 12226 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12271 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12346 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12354 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12371 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12422 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12452 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12479 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12484 | 14 | — | 0160-examples.js |
| runStarter | 12498 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12508 | 1 | — | 0160-examples.js |
| useExample | 12650 | 4 | — | 0160-examples.js |
| openExamples | 12654 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12690 | 8 | — | 0170-catalogs.js |
| readCatalog | 12698 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12752 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12760 | 7 | — | 0170-catalogs.js |
| catName | 12808 | 1 | — | 0170-catalogs.js |
| openCatalog | 12970 | 68 | — | 0170-catalogs.js |
| localName | 13043 | 8 | — | 0170-catalogs.js |
| catalogRow | 13051 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13091 | 6 | — | 0170-catalogs.js |
| argSep | 13099 | 1 | — | 0170-catalogs.js |
| syntaxText | 13100 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13111 | 4 | — | 0170-catalogs.js |
| useItem | 13115 | 5 | — | 0170-catalogs.js |
| unitText | 13158 | 5 | — | 0170-catalogs.js |
| loadSugData | 13163 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13170 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13198 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13214 | 15 | — | 0170-catalogs.js |
| unitsIn | 13231 | 14 | — | 0170-catalogs.js |
| unitNote | 13245 | 1 | — | 0170-catalogs.js |
| conversionChips | 13273 | 13 | — | 0170-catalogs.js |
| nameChips | 13288 | 40 | — | 0170-catalogs.js |
| unitCategory | 13329 | 4 | — | 0170-catalogs.js |
| showSuggest | 13333 | 11 | — | 0170-catalogs.js |
| applySuggest | 13345 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13372 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13414 | 62 | — | 0170-catalogs.js |
| argContext | 13482 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13500 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13537 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13569 | 1 | — | 0180-plot.js |
| topParts | 13571 | 12 | — | 0180-plot.js |
| topEquals | 13584 | 9 | — | 0180-plot.js |
| polarText | 13594 | 1 | — | 0180-plot.js |
| lineItems | 13596 | 28 | — | 0180-plot.js |
| equal2dKey | 13628 | 1 | — | 0180-plot.js |
| equal2dFor | 13629 | 9 | — | 0180-plot.js |
| plotItems | 13638 | 7 | — | 0180-plot.js |
| itemDefines | 13648 | 1 | — | 0180-plot.js |
| boxKind | 13663 | 1 | — | 0180-plot.js |
| tRange | 13665 | 1 | — | 0180-plot.js |
| sampleCurve | 13667 | 28 | — | 0180-plot.js |
| marchCells | 13697 | 48 | — | 0180-plot.js |
| gridAxis | 13745 | 1 | — | 0180-plot.js |
| computeImplicit | 13747 | 50 | — | 0180-plot.js |
| implicitWindow | 13798 | 8 | — | 0180-plot.js |
| shownExpr | 13809 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13821 | 1 | — | 0190-sliders.js |
| fkLetters | 13824 | 4 | — | 0190-sliders.js |
| sliderLetters | 13828 | 10 | — | 0190-sliders.js |
| withSliders | 13839 | 4 | — | 0190-sliders.js |
| sliderOf | 13846 | 9 | — | 0190-sliders.js |
| sliderSet | 13855 | 5 | — | 0190-sliders.js |
| sliderValues | 13860 | 5 | — | 0190-sliders.js |
| sliderShown | 13865 | 1 | — | 0190-sliders.js |
| sliderBox | 13868 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13996 | 22 | — | 0190-sliders.js |
| sliderGif | 14020 | 39 | — | 0190-sliders.js |
| frameWithBand | 14060 | 12 | — | 0190-sliders.js |
| closedCurve | 14074 | 6 | — | 0190-sliders.js |
| selfCrossings | 14086 | 35 | — | 0190-sliders.js |
| crossesItself | 14121 | 40 | — | 0190-sliders.js |
| polarCover | 14170 | 42 | — | 0190-sliders.js |
| overlapShare | 14212 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14252 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14283 | 1 | — | 0190-sliders.js |
| curveValue | 14284 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14305 | 23 | — | 0190-sliders.js |
| computeCurves | 14328 | 12 | — | 0190-sliders.js |
| curvesBox | 14341 | 8 | — | 0190-sliders.js |
| drawCurves | 14349 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14369 | 10 | — | 0190-sliders.js |
| openPlot | 14379 | 212 | — | 0190-sliders.js |
| openPlotWith | 14599 | 30 | — | 0190-sliders.js |
| askEngine | 14634 | 4 | — | 0190-sliders.js |
| askNumber | 14643 | 4 | — | 0190-sliders.js |
| askText | 14649 | 1 | — | 0190-sliders.js |
| withoutC | 14653 | 8 | — | 0190-sliders.js |
| applyPending | 14662 | 45 | — | 0190-sliders.js |
| compute | 14707 | 98 | — | 0190-sliders.js |
| autoView | 14805 | 50 | — | 0190-sliders.js |
| ctlRoom | 14856 | 4 | — | 0190-sliders.js |
| withoutRoom | 14861 | 5 | — | 0190-sliders.js |
| gifRoom | 14867 | 5 | — | 0190-sliders.js |
| niceStep | 14872 | 6 | — | 0190-sliders.js |
| fmt | 14879 | 7 | — | 0190-sliders.js |
| gridValues | 14888 | 8 | — | 0190-sliders.js |
| viewOk | 14897 | 4 | — | 0190-sliders.js |
| draw | 14901 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15012 | 27 | — | 0190-sliders.js |
| shortValue | 15041 | 10 | — | 0190-sliders.js |
| zoom | 15051 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15082 | 134 | — | 0190-sliders.js |
| showPoint | 15216 | 22 | — | 0190-sliders.js |
| setItems | 15239 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15271 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15319 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15320 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15325 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15341 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15345 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15346 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15361 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15390 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15400 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15425 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15486 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15491 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15492 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15494 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15498 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15509 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15520 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15530 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15556 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15574 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15598 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15610 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15619 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15622 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15624 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15632 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15652 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15675 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15683 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15685 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15699 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15725 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15727 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15733 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15748 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15756 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15758 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15778 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15801 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15807 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15814 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15836 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15867 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15873 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15883 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15915 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15935 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15937 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15947 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15965 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 15973 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15980 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 15997 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16009 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16022 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16024 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16029 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16035 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16036 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16038 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16039 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16046 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16056 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16064 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16116 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16121 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16129 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16144 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16176 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16244 | 62 | — | 0230-area.js |
| syncAreaBox | 16307 | 8 | — | 0230-area.js |
| setAreaOpen | 16317 | 11 | — | 0230-area.js |
| revToggled | 16330 | 11 | — | 0230-area.js |
| revFailed | 16349 | 6 | — | 0230-area.js |
| revLit | 16355 | 1 | — | 0230-area.js |
| revTo3d | 16356 | 25 | — | 0230-area.js |
| revHint | 16383 | 13 | — | 0230-area.js |
| revReady | 16398 | 7 | — | 0230-area.js |
| buildShapes | 16409 | 27 | — | 0230-area.js |
| buildShapes2d | 16436 | 1 | — | 0230-area.js |
| drawShape2d | 16439 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16451 | 23 | — | 0230-area.js |
| areaG | 16474 | 1 | — | 0230-area.js |
| areaTyped | 16478 | 1 | — | 0230-area.js |
| areaPairChanged | 16479 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16551 | 16 | — | 0230-area.js |
| findCrossings | 16571 | 44 | — | 0230-area.js |
| crossingsOver | 16618 | 12 | — | 0230-area.js |
| niceNumber | 16632 | 14 | — | 0230-area.js |
| short | 16646 | 1 | — | 0230-area.js |
| splitRoots | 16648 | 8 | — | 0230-area.js |
| computeArea | 16659 | 11 | — | 0230-area.js |
| areaNotDrawn | 16671 | 10 | — | 0230-area.js |
| areaKey | 16682 | 4 | — | 0230-area.js |
| showAreaMode | 16686 | 7 | — | 0230-area.js |
| setAreaMode | 16693 | 11 | — | 0230-area.js |
| revealArea | 16705 | 9 | — | 0230-area.js |
| computeAreaOnly | 16715 | 95 | — | 0230-area.js |
| seriesY | 16812 | 11 | — | 0230-area.js |
| drawArea | 16823 | 88 | — | 0230-area.js |
| fmtK | 16912 | 5 | — | 0230-area.js |
| revState | 16918 | 4 | — | 0230-area.js |
| revUndoable | 16922 | 12 | — | 0230-area.js |
| revRestore | 16934 | 7 | — | 0230-area.js |
| revOpen | 16942 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16961 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16962 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16964 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16969 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16981 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 16984 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 16997 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17012 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17061 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17068 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17075 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17086 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17109 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17130 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17144 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17154 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17158 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17213 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17215 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17361 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17388 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17479 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17625 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17657 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17670 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17686 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17687 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17689 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17701 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17714 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17721 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17725 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17736 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17942 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17959 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18125 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18143 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18146 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18170 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18190 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18197 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18222 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18235 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18301 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18414 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18449 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18462 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18492 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18514 | 1 | — | 0260-volume.js |
| shapeTo3d | 18516 | 7 | — | 0260-volume.js |
| buildVolume3d | 18523 | 143 | — | 0260-volume.js |
| volumeAuto | 18668 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18680 | 6 | — | 0260-volume.js |
| drawSphere | 18688 | 26 | — | 0260-volume.js |
| clearVolume | 18715 | 8 | — | 0260-volume.js |
| setVolumeShade | 18725 | 15 | — | 0260-volume.js |
| solidNow | 18748 | 7 | — | 0260-volume.js |
| showSolidValues | 18755 | 17 | — | 0260-volume.js |
| solidRefresh | 18773 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18778 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18785 | 30 | — | 0260-volume.js |
| volumeSetup | 18816 | 10 | — | 0260-volume.js |
| realRegion | 18836 | 10 | — | 0260-volume.js |
| findRealRegion | 18846 | 58 | — | 0260-volume.js |
| signChanges | 18905 | 9 | — | 0260-volume.js |
| polar | 18914 | 1 | — | 0260-volume.js |
| regionExpr | 18917 | 6 | — | 0260-volume.js |
| regionNumeric | 18925 | 10 | — | 0260-volume.js |
| regionDigits | 18936 | 1 | — | 0260-volume.js |
| regionExact | 18942 | 1 | — | 0260-volume.js |
| regionIntegral | 18945 | 8 | — | 0260-volume.js |
| aboutValue | 18954 | 1 | — | 0260-volume.js |
| computeVolume | 18957 | 32 | — | 0260-volume.js |
| encOffer | 18992 | 9 | — | 0260-volume.js |
| computeSurface | 19003 | 71 | — | 0260-volume.js |
| encD | 19097 | 1 | — | 0260-volume.js |
| encGrid | 19099 | 5 | — | 0260-volume.js |
| encParts | 19105 | 22 | — | 0260-volume.js |
| encEdge | 19129 | 14 | — | 0260-volume.js |
| nearSimples | 19144 | 12 | — | 0260-volume.js |
| nearSimple | 19156 | 1 | — | 0260-volume.js |
| shiftSq | 19158 | 1 | — | 0260-volume.js |
| encValues | 19160 | 1 | — | 0260-volume.js |
| encRound | 19162 | 39 | — | 0260-volume.js |
| encRect | 19203 | 33 | — | 0260-volume.js |
| encSum | 19238 | 28 | — | 0260-volume.js |
| encNumeric | 19268 | 6 | — | 0260-volume.js |
| encText | 19275 | 12 | — | 0260-volume.js |
| encExpr | 19289 | 13 | — | 0260-volume.js |
| encIntegral | 19304 | 20 | — | 0260-volume.js |
| encRegion | 19327 | 34 | — | 0260-volume.js |
| computeEnclosed | 19362 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19452 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19453 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19466 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19478 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19499 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19501 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19601 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19674 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19691 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19691 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19693 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19701 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19716 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19724 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19730 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19765 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19775 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19787 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19871 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19877 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19886 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19965 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19967 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19976 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20001 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20032 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20098 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20118 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20131 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20142 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20143 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20149 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20207 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20208 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20208 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20209 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20210 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20211 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20212 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20249 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20263 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20264 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20270 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20294 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20303 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20338 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20345 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20348 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20355 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20373 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20380 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20408 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20415 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20420 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20421 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20609 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20622 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20672 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20680 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20696 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20730 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20748 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20749 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20756 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20762 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20774 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20779 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20794 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20813 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20834 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20884 | 10 | — | 0290-3d-plot-1.js |
| labText | 20895 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20898 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20899 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20910 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20925 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20930 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20949 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20964 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20993 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20995 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20997 | 1 | — | 0290-3d-plot-1.js |
| digits | 20999 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21009 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21013 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21020 | 29 | — | 0290-3d-plot-1.js |
| digText | 21050 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21059 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21061 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21063 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21067 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21079 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21159 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21168 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21184 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21191 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21364 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21391 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21420 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21441 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21453 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21466 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21479 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21537 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21540 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21569 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21647 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21678 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21719 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21764 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21771 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21777 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21786 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21791 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21797 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21798 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21799 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21803 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21804 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21805 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21813 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21865 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21889 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21946 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21976 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22009 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22033 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22040 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22099 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22106 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22317 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22336 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22379 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22382 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22383 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22385 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22389 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22395 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22510 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22559 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22579 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22714 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22727 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22784 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22905 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23070 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23113 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23314 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23335 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23337 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23348 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23367 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23398 | 1 | — | 0310-3d-plot-3.js |
| pp | 23400 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23403 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23410 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23420 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23427 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23465 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23505 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23513 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23520 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23550 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23552 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23559 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23576 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23590 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23665 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23780 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23850 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23879 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23932 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23957 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24016 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24028 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24280 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24284 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25071 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25084 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25105 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25136 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25356 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25357 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25359 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25368 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25369 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25371 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25374 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25375 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25381 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25392 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25393 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25406 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25439 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25453 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25473 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25496 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25520 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25540 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25557 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25562 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25568 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25582 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25583 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25600 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25626 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25637 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25661 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25674 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25700 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26240 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26246 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26248 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26267 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26325 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26329 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26335 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26343 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26355 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26557 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26619 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26622 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26625 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26626 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26627 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26653 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26660 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26672 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26681 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26701 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26724 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26730 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26734 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26753 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26791 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26835 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26869 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26871 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26872 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26878 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26880 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26892 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26905 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26917 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26928 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26947 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26960 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26982 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26989 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27001 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27006 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27051 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27079 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27094 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27142 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27362 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27387 | 14 | — | 0380-user-definitions.js |
| noteNames | 27402 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27421 | 8 | — | 0380-user-definitions.js |
| noArgument | 27430 | 1 | — | 0380-user-definitions.js |
| savedForm | 27432 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27437 | 30 | — | 0380-user-definitions.js |
| renameDef | 27471 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27482 | 5 | — | 0380-user-definitions.js |
| defsNow | 27488 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27494 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27510 | 1 | — | 0380-user-definitions.js |
| openDefs | 27511 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27666 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27674 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27693 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27721 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27731 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27732 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27741 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27752 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27762 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27806 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27827 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27839 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27852 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27865 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27866 | 28 | — | 0400-history-search-selection.js |
| selKey | 27899 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27900 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27924 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27949 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27957 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27986 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27994 | 12 | — | 0400-history-search-selection.js |
| selMore | 28006 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28079 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28084 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28096 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28097 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28113 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28122 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28152 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28166 | 7 | — | 0410-memory-keys.js |
| showMemory | 28173 | 10 | — | 0410-memory-keys.js |
| memOp | 28189 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28208 | 1 | — | 0410-memory-keys.js |
| memRecall | 28217 | 3 | — | 0410-memory-keys.js |
| memAdd | 28222 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28292 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28298 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28315 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28320 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28337 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28347 | 5 | — | 0420-what-is-new.js |
| CARDS | 28354 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28362 | 5 | — | 0420-what-is-new.js |
| closeNews | 28369 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28370 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28414 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28437 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28438 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28441 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28452 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28454 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28483 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28493 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28498 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28507 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28557 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28559 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28575 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28584 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28593 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28611 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28633 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28651 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28660 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28677 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28680 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28686 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28695 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28705 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28716 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28741 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28745 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28752 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28773 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28774 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28788 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28794 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28800 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28815 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28919 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28926 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28954 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28960 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28969 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28976 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28983 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28985 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28991 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28996 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29001 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29002 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29003 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29012 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29017 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29028 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29035 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29059 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29062 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29079 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29110 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29117 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29120 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29123 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29127 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29138 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29157 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29379 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29397 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29399 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29407 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29410 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29419 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29426 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29433 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29461 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29462 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29466 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29478 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29492 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29554 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29587 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29675 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29688 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29725 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29727 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29729 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29732 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29739 | 1 | — | 0440-everyday-calculations.js |
| grown | 29742 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29744 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29823 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29825 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29864 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29871 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29873 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29874 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29876 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29876 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29878 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29880 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29883 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29887 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29887 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29889 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29890 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29891 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29893 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29895 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29908 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29912 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29913 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29917 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29976 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29986 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29996 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30094 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30168 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30217 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30294 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30338 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30348 | 55 | — | 0445-everyday-calculations-2.js |
| eraOf | 30407 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30414 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30416 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30436 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30437 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30438 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30440 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30443 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30444 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30490 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30505 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30509 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30515 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30521 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30568 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30584 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30586 | 5 | — | 0460-statistics-1.js |
| statNum | 30592 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30607 | 5 | — | 0460-statistics-1.js |
| statVal | 30616 | 4 | — | 0460-statistics-1.js |
| statPlain | 30628 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30639 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30651 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30663 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30676 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30683 | 4 | — | 0460-statistics-1.js |
| statMedian | 30693 | 1 | — | 0460-statistics-1.js |
| statSum | 30697 | 5 | — | 0460-statistics-1.js |
| statOne | 30703 | 17 | — | 0460-statistics-1.js |
| allSame | 30723 | 1 | — | 0460-statistics-1.js |
| statLine | 30726 | 17 | — | 0460-statistics-1.js |
| statR2 | 30745 | 10 | — | 0460-statistics-1.js |
| statModels | 30756 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30873 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30887 | 1 | — | 0460-statistics-1.js |
| notePut | 30888 | 1 | — | 0460-statistics-1.js |
| noteSum | 30889 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30890 | 21 | — | 0460-statistics-1.js |
| slipKey | 30939 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30941 | 155 | — | 0460-statistics-1.js |
| importDecode | 31111 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31128 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31149 | 7 | — | 0460-statistics-1.js |
| importParse | 31157 | 33 | — | 0460-statistics-1.js |
| importFailText | 31190 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31201 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31216 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31291 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31315 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31321 | 2 | — | 0460-statistics-1.js |
| noteWord | 31325 | 1 | — | 0460-statistics-1.js |
| noteUses | 31327 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31341 | 673 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32019 | 9 | — | 0460-statistics-1.js |
| DISTS | 32029 | 7 | — | 0460-statistics-1.js |
| distCheck | 32038 | 7 | — | 0460-statistics-1.js |
| distPdf | 32046 | 14 | — | 0460-statistics-1.js |
| distMoments | 32081 | 7 | — | 0470-statistics-2.js |
| distRange | 32088 | 8 | — | 0470-statistics-2.js |
| distExpr | 32102 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32119 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32162 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32190 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32206 | 8 | — | 0470-statistics-2.js |
| tickNum | 32214 | 1 | — | 0470-statistics-2.js |
| binStep | 32218 | 10 | — | 0470-statistics-2.js |
| statPoly | 32229 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32250 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32252 | 1 | — | 0470-statistics-2.js |
| statsNow | 32258 | 1 | — | 0470-statistics-2.js |
| statsWith | 32265 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32277 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32300 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32314 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33059 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33063 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33064 | 1 | — | 0470-statistics-2.js |
| unitKind | 33075 | 1 | — | 0470-statistics-2.js |
| convUnits | 33078 | 1 | — | 0470-statistics-2.js |
| unitShort | 33080 | 1 | — | 0470-statistics-2.js |
| unitName | 33082 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33084 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33085 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33087 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33089 | 4 | — | 0470-statistics-2.js |
| plainText | 33099 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33101 | 6 | — | 0470-statistics-2.js |
| currencySign | 33108 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33113 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33115 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33118 | 1 | — | 0470-statistics-2.js |
| unitParts | 33120 | 12 | — | 0470-statistics-2.js |
| unitFind | 33133 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33147 | 33 | — | 0470-statistics-2.js |
| openConverter | 33182 | 5 | — | 0470-statistics-2.js |
| convertPane | 33194 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33201 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33654 | 1 | — | 0480-tools-1.js |
| toolMatches | 33655 | 6 | — | 0480-tools-1.js |
| toolTexts | 33666 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33679 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33688 | 4 | — | 0480-tools-1.js |
| toolMoment | 33697 | 1 | — | 0480-tools-1.js |
| toolCopy | 33698 | 1 | — | 0480-tools-1.js |
| toolKeep | 33699 | 1 | — | 0480-tools-1.js |
| toolMemo | 33701 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33702 | 1 | — | 0480-tools-1.js |
| itApi | 33703 | 8 | — | 0480-tools-1.js |
| loadCAD | 33712 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33718 | 4 | — | 0480-tools-1.js |
| cadApi | 33722 | 12 | — | 0480-tools-1.js |
| openCAD | 33734 | 4 | — | 0480-tools-1.js |
| pickCad | 33740 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33765 | 8 | — | 0480-tools-1.js |
| cadArrived | 33773 | 26 | — | 0480-tools-1.js |
| loadAR | 33800 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33803 | 4 | — | 0480-tools-1.js |
| arApi | 33809 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33816 | 3 | — | 0480-tools-1.js |
| loadTech | 33822 | 4 | — | 0480-tools-1.js |
| jsonOf | 33826 | 1 | — | 0480-tools-1.js |
| techApi | 33827 | 23 | — | 0480-tools-1.js |
| openTech | 33850 | 3 | — | 0480-tools-1.js |
| openToolLine | 33854 | 1 | — | 0480-tools-1.js |
| itKindOf | 33859 | 15 | — | 0480-tools-1.js |
| itWork | 33874 | 4 | — | 0480-tools-1.js |
| itPreview | 33879 | 8 | — | 0480-tools-1.js |
| itCommit | 33888 | 11 | — | 0480-tools-1.js |
| updateItBand | 33902 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33918 | 3 | — | 0480-tools-1.js |
| useTool | 33921 | 11 | — | 0480-tools-1.js |
| toolRow | 33932 | 5 | — | 0480-tools-1.js |
| openTools | 33937 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34003 | 2 | — | 0480-tools-1.js |
| PV | 34006 | 23 | — | 0480-tools-1.js |
| PHYS | 34031 | 144 | — | 0480-tools-1.js |
| sigDigits | 34176 | 8 | — | 0480-tools-1.js |
| sigRound | 34186 | 13 | — | 0480-tools-1.js |
| unitShow | 34200 | 1 | — | 0480-tools-1.js |
| supNum | 34201 | 1 | — | 0480-tools-1.js |
| unitDim | 34204 | 8 | — | 0480-tools-1.js |
| closedExpr | 34215 | 1 | — | 0480-tools-1.js |
| physValue | 34216 | 16 | — | 0480-tools-1.js |
| physParse | 34233 | 6 | — | 0480-tools-1.js |
| physSolve | 34245 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34292 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34489 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34490 | 1 | — | 0480-tools-1.js |
| prRng | 34493 | 5 | — | 0480-tools-1.js |
| prGcd | 34498 | 1 | — | 0480-tools-1.js |
| prQ | 34499 | 1 | — | 0480-tools-1.js |
| prQtext | 34500 | 1 | — | 0480-tools-1.js |
| prPoly | 34503 | 9 | — | 0480-tools-1.js |
| prMake | 34513 | 75 | — | 0480-tools-1.js |
| prSteps | 34589 | 1 | — | 0480-tools-1.js |
| prAsk | 34590 | 6 | — | 0480-tools-1.js |
| prAnswer | 34597 | 8 | — | 0480-tools-1.js |
| prParts | 34606 | 7 | — | 0480-tools-1.js |
| prJudge | 34614 | 23 | — | 0480-tools-1.js |
| prHint | 34638 | 11 | — | 0480-tools-1.js |
| prRedo | 34649 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34650 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34651 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34655 | 2 | — | 0480-tools-1.js |
| prIsIT | 34657 | 1 | — | 0480-tools-1.js |
| prSub | 34658 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34659 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34660 | 76 | — | 0480-tools-1.js |
| prAskIT | 34736 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34762 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34774 | 18 | — | 0480-tools-1.js |
| prHintIT | 34793 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34821 | 32 | — | 0480-tools-1.js |
| itGoName | 34969 | 6 | — | 0490-tools-2.js |
| itGo | 34975 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34980 | 23 | — | 0490-tools-2.js |
| openITIndex | 35003 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35017 | 13 | — | 0490-tools-2.js |
| prPrint | 35030 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35040 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35150 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35234 | 1 | — | 0490-tools-2.js |
| cardOf | 35243 | 1 | — | 0490-tools-2.js |
| levelName | 35244 | 1 | — | 0490-tools-2.js |
| openLearn | 35245 | 30 | — | 0490-tools-2.js |
| cardGraph | 35276 | 37 | — | 0490-tools-2.js |
| cardExample | 35317 | 18 | — | 0490-tools-2.js |
| cardSection | 35335 | 1 | — | 0490-tools-2.js |
| symLearned | 35352 | 1 | — | 0490-tools-2.js |
| symDictInto | 35353 | 25 | — | 0490-tools-2.js |
| symExample | 35382 | 7 | — | 0490-tools-2.js |
| symSlider | 35390 | 28 | — | 0490-tools-2.js |
| openSymCard | 35419 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35446 | 33 | — | 0490-tools-2.js |
| openCard | 35480 | 34 | — | 0490-tools-2.js |
| autoArgs | 35515 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35516 | 27 | — | 0490-tools-2.js |
| keyWhere | 35547 | 8 | — | 0490-tools-2.js |
| howShown | 35555 | 1 | — | 0490-tools-2.js |
| howGo | 35556 | 1 | — | 0490-tools-2.js |
| howRow | 35557 | 9 | — | 0490-tools-2.js |
| cardForLine | 35567 | 24 | — | 0490-tools-2.js |
| cardKeys | 35592 | 1 | — | 0490-tools-2.js |
| cardHow | 35597 | 7 | — | 0490-tools-2.js |
| lsE | 35605 | 1 | — | 0490-tools-2.js |
| lsS | 35606 | 1 | — | 0490-tools-2.js |
| ownText | 35608 | 1 | — | 0490-tools-2.js |
| lessonFill | 35619 | 10 | — | 0490-tools-2.js |
| prHow | 35631 | 1 | — | 0490-tools-2.js |
| unitSheet | 35634 | 10 | — | 0490-tools-2.js |
| newestLine | 35647 | 1 | — | 0490-tools-2.js |
| openToolId | 35648 | 1 | — | 0490-tools-2.js |
| open3dTry | 35649 | 7 | — | 0490-tools-2.js |
| needLine | 35656 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35657 | 36 | — | 0490-tools-2.js |
| openAppCard | 35693 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35712 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35717 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35725 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35737 | 8 | — | 0500-lists.js |
| openLists | 35745 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35769 | 2 | — | 0510-result-actions.js |
| copyActs | 35771 | 1 | — | 0510-result-actions.js |
| valueSheet | 35772 | 6 | — | 0510-result-actions.js |
| resultSheet | 35786 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35799 | 7 | — | 0510-result-actions.js |
| keepResult | 35813 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35988 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36196 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36239 | 1 | — | 0520-settings.js |
| updateChips | 36240 | 12 | — | 0520-settings.js |
| fitBar | 36260 | 6 | — | 0520-settings.js |
| fitEntry | 36285 | 27 | — | 0520-settings.js |
| fieldInSight | 36314 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36324 | 10 | — | 0520-settings.js |
| precisionOther | 36335 | 6 | — | 0520-settings.js |
| cycle | 36341 | 7 | — | 0520-settings.js |
| quickNow | 36352 | 1 | — | 0520-settings.js |
| quickSheet | 36353 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36375 | 6 | — | 0520-settings.js |
| saveSettings | 36386 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36404 | 5 | — | 0530-about.js |
| shareApp | 36410 | 6 | — | 0530-about.js |
| sendFeedback | 36418 | 9 | — | 0530-about.js |
| openAbout | 36427 | 51 | — | 0530-about.js |
| loadLicenses | 36479 | 10 | — | 0530-about.js |
| openLicenses | 36489 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36518 | 1 | — | 0540-pro.js |
| proPrompt | 36524 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36561 | 5 | — | 0540-pro.js |
| openTerms | 36569 | 1 | — | 0540-pro.js |
| cautionLine | 36575 | 4 | — | 0540-pro.js |
| joinSentences | 36580 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36585 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36597 | 1 | — | 0540-pro.js |
| PRO_LINE | 36599 | 24 | — | 0540-pro.js |
| PRO_INFO | 36624 | 32 | — | 0540-pro.js |
| proFeatures | 36660 | 7 | — | 0540-pro.js |
| proIco | 36690 | 6 | — | 0540-pro.js |
| freeFeatures | 36697 | 6 | — | 0540-pro.js |
| openPro | 36703 | 7 | — | 0540-pro.js |
| proStrip | 36714 | 18 | — | 0540-pro.js |
| fillPro | 36732 | 78 | — | 0540-pro.js |
| buyPro | 36810 | 4 | — | 0540-pro.js |
| restorePro | 36814 | 5 | — | 0540-pro.js |
| proChanged | 36820 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36836 | 30 | — | 0550-export.js |
| plainNumber | 36871 | 4 | — | 0550-export.js |
| clearHistImport | 36883 | 4 | histImport | 0550-export.js |
| importHistory | 36887 | 6 | histImport | 0550-export.js |
| csvContext | 36908 | 6 | — | 0550-export.js |
| readContext | 36914 | 13 | — | 0550-export.js |
| mapSnapshot | 36927 | 1 | — | 0550-export.js |
| fitFormOk | 36932 | 1 | — | 0550-export.js |
| histArith | 36933 | 1 | — | 0550-export.js |
| histValueOk | 36934 | 1 | — | 0550-export.js |
| saysExact | 36937 | 1 | — | 0550-export.js |
| keptValueOk | 36938 | 1 | — | 0550-export.js |
| histDec | 36946 | 1 | — | 0550-export.js |
| histKindCell | 36954 | 1 | — | 0550-export.js |
| histValueCell | 36962 | 1 | — | 0550-export.js |
| histSolFits | 36965 | 9 | — | 0550-export.js |
| histValueFits | 36977 | 21 | — | 0550-export.js |
| histToolFromFile | 37002 | 15 | — | 0550-export.js |
| exprForm | 37021 | 1 | — | 0550-export.js |
| histKeyExpr | 37022 | 1 | — | 0550-export.js |
| histFromComma | 37024 | 7 | — | 0550-export.js |
| histFromFile | 37035 | 6 | — | 0550-export.js |
| histExprFromFile | 37044 | 4 | — | 0550-export.js |
| histMinute | 37050 | 1 | — | 0550-export.js |
| histFileSame | 37063 | 23 | — | 0550-export.js |
| histAnswerKey | 37089 | 6 | — | 0550-export.js |
| histSameLine | 37098 | 2 | — | 0550-export.js |
| renumberRead | 37104 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37119 | 6 | — | 0550-export.js |
| parseHistoryFile | 37126 | 94 | — | 0550-export.js |
| histCsvKey | 37245 | 1 | — | 0550-export.js |
| readHistoryFile | 37254 | 85 | histPinned | 0550-export.js |
| historyFileText | 37343 | 1 | — | 0550-export.js |
| exportHistory | 37346 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37377 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37382 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37390 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37400 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37406 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37415 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37433 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37463 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37486 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37493 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37530 | 7 | — | 0570-back-pause.js |
| resetKeys | 37541 | 5 | — | 0570-back-pause.js |
| resetSheet | 37546 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37571 | 12 | — | 0570-back-pause.js |
| undoReady | 37585 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37589 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37591 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37594 | 7 | — | 0570-back-pause.js |
| resetAll | 37601 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37631 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37640 | 23 | — | 0570-back-pause.js |
| defsOf | 37663 | 1 | — | 0570-back-pause.js |
| namesGone | 37665 | 10 | — | 0570-back-pause.js |
| putBackLater | 37678 | 7 | — | 0570-back-pause.js |
| lostSheet | 37687 | 10 | — | 0570-back-pause.js |
| resetUndo | 37697 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37758 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37767 | 4 | — | 0570-back-pause.js |
| plainObj | 37771 | 1 | — | 0570-back-pause.js |
| keptInner | 37773 | 1 | — | 0570-back-pause.js |
| nameOk | 37775 | 1 | — | 0570-back-pause.js |
| textOk | 37776 | 1 | — | 0570-back-pause.js |
| defVarOk | 37777 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37778 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37781 | 2 | — | 0570-back-pause.js |
| backupValue | 37784 | 57 | — | 0570-back-pause.js |
| backupCheck | 37844 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37893 | 4 | — | 0570-back-pause.js |
| utf8Size | 37918 | 10 | — | 0570-back-pause.js |
| megabytes | 37928 | 1 | — | 0570-back-pause.js |
| groupedInt | 37929 | 1 | — | 0570-back-pause.js |
| backupOver | 37931 | 35 | — | 0570-back-pause.js |
| backupData | 37967 | 24 | — | 0570-back-pause.js |
| backupExport | 37991 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38028 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38042 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38060 | 13 | — | 0570-back-pause.js |
| backupArrived | 38074 | 7 | — | 0570-back-pause.js |
| backupSheet | 38082 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38112 | 1 | — | 0570-back-pause.js |
| defineEach | 38114 | 13 | — | 0570-back-pause.js |
| backupApply | 38127 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38178 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38179 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38212 | 3 | — | 0580-boot.js |
| activeSkin | 38215 | 1 | — | 0580-boot.js |
| skinFace | 38217 | 6 | — | 0580-boot.js |
| openSettingAt | 38224 | 8 | — | 0580-boot.js |
| openThemes | 38233 | 5 | — | 0580-boot.js |
| closeSkinTip | 38243 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38244 | 21 | skinTip | 0580-boot.js |
| tellBars | 38268 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38278 | 7 | — | 0580-boot.js |
| addKeyHint | 38286 | 4 | — | 0580-boot.js |
| syncKeyHints | 38290 | 6 | — | 0580-boot.js |
| fitKeyHints | 38298 | 13 | — | 0580-boot.js |
| applyTheme | 38312 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38343 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38368 | 19 | — | 0580-boot.js |
| chooseLanguage | 38390 | 5 | — | 0580-boot.js |
| langAutoLabel | 38396 | 5 | — | 0580-boot.js |
| langAutoNote | 38401 | 1 | — | 0580-boot.js |
| setLanguage | 38402 | 25 | — | 0580-boot.js |
| boot | 38451 | 29 | — | 0580-boot.js |
| startupMark | 38485 | 8 | — | 0580-boot.js |
| startEngine | 38493 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
